const express = require('express');
const multer = require('multer');
const mongoose = require('mongoose');
const Document = require('../models/Document');
const { getDemoDocument } = require('../data/demoDocument');

const router = express.Router();
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
});

const LANG_NAMES = { en: 'English', hi: 'Hindi', mr: 'Marathi', ta: 'Tamil' };

function hasValidApiKey() {
  const key = process.env.OPENAI_API_KEY;
  return Boolean(key && key.trim() && key.trim() !== 'your_key_here');
}

router.post('/', upload.single('image'), async (req, res) => {
  try {
    const language = ['en', 'hi', 'mr', 'ta'].includes(req.body.language)
      ? req.body.language
      : 'en';
    const isDemo = req.body.demo === 'true' || req.body.demo === true;

    if (isDemo) {
      const demoDoc = getDemoDocument(language);
      return res.json({ document: demoDoc, isDemo: true });
    }

    if (!hasValidApiKey()) {
      return res.json({
        keyMissing: true,
        message: 'API key not set. Add OPENAI_API_KEY to .env or try the demo document.',
        demoAvailable: true,
      });
    }

    if (!req.file) {
      return res.status(400).json({ error: 'Please upload a document photo.' });
    }

    const base64Image = req.file.buffer.toString('base64');
    const mimeType = req.file.mimetype || 'image/jpeg';
    const targetLang = LANG_NAMES[language] || 'Hindi';

    const systemPrompt = `You are Samajh, a voice-first assistant helping low-literacy users in India understand legal/financial documents.
Analyze the uploaded document image and respond ONLY with valid JSON (no markdown) in ${targetLang} at a simple class-5 spoken reading level:
{
  "title": "short document title",
  "docType": "loan | rent | land | job | insurance | other",
  "extractedText": "key clauses and numbers extracted from the image",
  "summary": "2-3 short spoken sentences summarizing what this paper is and the main commitment",
  "keyFacts": {
    "amount": "...",
    "interestRate": "...",
    "tenure": "...",
    "emi": "...",
    "penalty": "...",
    "collateral": "..."
  },
  "sections": [
    {
      "title": "section title",
      "plainText": "simple spoken explanation",
      "clauseRef": "Clause X",
      "riskLevel": "normal | caution | red_flag",
      "riskReason": "short reason"
    }
  ],
  "redFlags": [
    { "clauseRef": "Clause X", "message": "spoken warning starting with Careful/सावधान/கவனம்" }
  ]
}`;

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: systemPrompt },
          {
            role: 'user',
            content: [
              { type: 'text', text: `Explain this document in simple spoken ${targetLang}.` },
              {
                type: 'image_url',
                image_url: { url: `data:${mimeType};base64,${base64Image}` },
              },
            ],
          },
        ],
        max_tokens: 1200,
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      return res.status(502).json({ error: 'AI analysis failed', details: errText });
    }

    const data = await response.json();
    const raw = data.choices?.[0]?.message?.content || '{}';
    const parsed = JSON.parse(raw.replace(/```json|```/g, '').trim());

    let savedDoc = { ...parsed, language, isDemo: false, _id: `mem-${Date.now()}` };
    if (mongoose.connection.readyState === 1) {
      const doc = await Document.create({ ...parsed, language, isDemo: false });
      savedDoc = doc.toObject();
    }

    return res.json({ document: savedDoc, isDemo: false });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Server error' });
  }
});

module.exports = router;
