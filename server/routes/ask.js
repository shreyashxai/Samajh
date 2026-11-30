const express = require('express');
const { getDemoAnswer } = require('../data/demoDocument');

const router = express.Router();
const LANG_NAMES = { en: 'English', hi: 'Hindi', mr: 'Marathi', ta: 'Tamil' };

function hasValidApiKey() {
  const key = process.env.OPENAI_API_KEY;
  return Boolean(key && key.trim() && key.trim() !== 'your_key_here');
}

router.post('/', async (req, res) => {
  try {
    const { question, language = 'en', documentContext = '', isDemo = false } = req.body;

    if (!question || !question.trim()) {
      return res.status(400).json({ error: 'Question is required.' });
    }

    if (isDemo) {
      const demoReply = getDemoAnswer(question, language);
      return res.json({ ...demoReply, isDemo: true });
    }

    if (!hasValidApiKey()) {
      return res.json({
        keyMissing: true,
        message: 'API key not set. Add OPENAI_API_KEY to .env or use Demo mode.',
        demoAvailable: true,
      });
    }

    const targetLang = LANG_NAMES[language] || 'Hindi';
    const prompt = `You are Samajh. Answer the user's question ONLY from the document context below.
If the answer is not in the document, say "This is not written in your paper" in ${targetLang}.
Keep the answer to 2-3 short, simple spoken sentences in ${targetLang} (class-5 reading level) and cite the clause if present.

Document context:
${documentContext}`;

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: prompt },
          { role: 'user', content: question },
        ],
        max_tokens: 300,
      }),
    });

    if (!response.ok) {
      return res.status(502).json({ error: 'AI answer failed' });
    }

    const data = await response.json();
    const answer = data.choices?.[0]?.message?.content?.trim() || '';
    return res.json({ answer, grounded: true, isDemo: false });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Server error' });
  }
});

module.exports = router;
