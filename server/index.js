require('dotenv').config();
const path = require('path');
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const analyzeRoute = require('./routes/analyze');
const askRoute = require('./routes/ask');
const consentRoute = require('./routes/consent');

const app = express();
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/samajh';

app.use(cors());
app.use(express.json({ limit: '2mb' }));

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    mongoConnected: mongoose.connection.readyState === 1,
    hasApiKey: Boolean(
      process.env.OPENAI_API_KEY &&
        process.env.OPENAI_API_KEY.trim() !== 'your_key_here'
    ),
  });
});

app.use('/api/analyze', analyzeRoute);
app.use('/api/ask', askRoute);
app.use('/api/consent', consentRoute);

const publicDir = path.join(__dirname, 'public');
app.use(express.static(publicDir));
app.get('*', (_req, res) => {
  res.sendFile(path.join(publicDir, 'index.html'));
});

mongoose
  .connect(MONGO_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch((err) => console.warn('MongoDB unavailable, using in-memory fallback:', err.message));

app.listen(PORT, () => {
  console.log(`Samajh server running on http://localhost:${PORT}`);
});
