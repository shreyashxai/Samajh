const mongoose = require('mongoose');

const sectionSchema = new mongoose.Schema(
  {
    title: String,
    plainText: String,
    clauseRef: String,
    riskLevel: {
      type: String,
      enum: ['normal', 'caution', 'red_flag'],
      default: 'normal',
    },
    riskReason: String,
  },
  { _id: false }
);

const documentSchema = new mongoose.Schema({
  title: { type: String, required: true },
  docType: { type: String, default: 'loan' },
  language: { type: String, enum: ['en', 'hi', 'mr', 'ta'], default: 'en' },
  extractedText: { type: String, required: true },
  summary: { type: String, required: true },
  keyFacts: {
    amount: String,
    interestRate: String,
    tenure: String,
    emi: String,
    penalty: String,
    collateral: String,
  },
  sections: [sectionSchema],
  redFlags: [
    {
      clauseRef: String,
      message: String,
      _id: false,
    },
  ],
  isDemo: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Document', documentSchema);
