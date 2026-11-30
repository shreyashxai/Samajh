const mongoose = require('mongoose');

const consentSchema = new mongoose.Schema({
  documentId: { type: String, required: true },
  documentHash: { type: String, required: true },
  language: { type: String, enum: ['en', 'hi', 'mr', 'ta'], default: 'en' },
  spokenConfirmation: { type: String, required: true },
  agreed: { type: Boolean, required: true },
  timestamp: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Consent', consentSchema);
