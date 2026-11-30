const express = require('express');
const crypto = require('crypto');
const mongoose = require('mongoose');
const Consent = require('../models/Consent');

const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const {
      documentId = 'demo',
      extractedText = '',
      language = 'hi',
      spokenConfirmation = 'Yes',
      agreed = true,
    } = req.body;

    const documentHash = crypto
      .createHash('sha256')
      .update(`${documentId}:${extractedText}`)
      .digest('hex')
      .slice(0, 16);

    const record = {
      documentId,
      documentHash,
      language,
      spokenConfirmation,
      agreed: Boolean(agreed),
      timestamp: new Date(),
    };

    if (mongoose.connection.readyState === 1) {
      const saved = await Consent.create(record);
      return res.json({ consent: saved });
    }

    return res.json({ consent: { ...record, _id: `mem-consent-${Date.now()}` } });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Server error' });
  }
});

module.exports = router;
