import React, { useState, useRef } from 'react';
import RingLogo from './components/RingLogo';
import Explainer from './components/Explainer';
import { useSpeech, detectSpokenLanguage } from './hooks/useSpeech';

const LANGUAGES = [
  { code: 'en', label: 'English', greeting: 'Hello, I am Samajh. Scan your document or try the demo.' },
  { code: 'hi', label: 'हिन्दी', greeting: 'नमस्ते, मैं समझ हूँ। अपना कागज़ स्कैन करें या डेमो देखें।' },
  { code: 'mr', label: 'मराठी', greeting: 'नमस्कार, मी समज आहे. तुमचा कागद स्कॅन करा किंवा डेमो पहा.' },
  { code: 'ta', label: 'தமிழ்', greeting: 'வணக்கம், நான் சமஜ். உங்கள் பத்திரத்தை ஸ்கேன் செய்யுங்கள் அல்லது டெமோ பார்க்கவும்.' },
];

export default function App() {
  const [language, setLanguage] = useState('en');
  const [activeDoc, setActiveDoc] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');
  const [previewUrl, setPreviewUrl] = useState('');
  const fileInputRef = useRef(null);
  const speech = useSpeech(language);

  const selectLanguage = (langObj) => {
    setLanguage(langObj.code);
    speech.speak(langObj.greeting);
  };

  const handleAnalyzeFile = async (file) => {
    if (!file) return;
    setPreviewUrl(URL.createObjectURL(file));
    setAnalyzing(true);
    setStatusMsg('');

    const formData = new FormData();
    formData.append('image', file);
    formData.append('language', language);

    try {
      const res = await fetch('/api/analyze', { method: 'POST', body: formData });
      const data = await res.json();
      if (data.keyMissing) {
        setStatusMsg(data.message);
      } else if (data.document) {
        setActiveDoc(data.document);
      } else {
        setStatusMsg(data.error || 'Could not analyze document.');
      }
    } catch {
      setStatusMsg('Server unreachable. Try the demo document below.');
    } finally {
      setAnalyzing(false);
    }
  };

  const handleDemo = async () => {
    setAnalyzing(true);
    setStatusMsg('');
    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ demo: true, language }),
      });
      const data = await res.json();
      if (data.document) setActiveDoc(data.document);
    } catch {
      setStatusMsg('Could not load demo document.');
    } finally {
      setAnalyzing(false);
    }
  };

  const handleHeroSpeak = () => {
    speech.listen(
      (transcript) => {
        const detected = detectSpokenLanguage(transcript);
        const targetCode = detected || language;
        if (detected && detected !== language) {
          setLanguage(detected);
        }
        const target = LANGUAGES.find((l) => l.code === targetCode) || LANGUAGES[0];
        speech.speak(target.greeting);
      },
      () => {
        const current = LANGUAGES.find((l) => l.code === language) || LANGUAGES[0];
        speech.speak(current.greeting);
      }
    );
  };

  return (
    <div className="app-shell">
      <div className="top-tagline">Voice-first. Made for India.</div>

      {activeDoc ? (
        <Explainer
          doc={activeDoc}
          language={language}
          onLanguageChange={setLanguage}
          speech={speech}
          onBack={() => {
            setActiveDoc(null);
            setPreviewUrl('');
          }}
        />
      ) : (
        <main className="hero-center">
          <RingLogo state={analyzing ? 'analyzing' : speech.isSpeaking ? 'speaking' : 'idle'} />

          <h1 className="hero-title">Meet Samajh</h1>
          <p className="hero-sub">Understand before you sign.</p>

          {statusMsg && (
            <div className="status-banner">
              {statusMsg}{' '}
              <button
                className="pill-btn accent-outline"
                style={{ marginLeft: 8, minHeight: 36, padding: '4px 12px' }}
                onClick={handleDemo}
              >
                Try demo document
              </button>
            </div>
          )}

          {previewUrl && analyzing && (
            <p style={{ fontWeight: 600, color: 'var(--accent-deep)' }}>
              Reading your paper...
            </p>
          )}

          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            capture="environment"
            style={{ display: 'none' }}
            onChange={(e) => handleAnalyzeFile(e.target.files?.[0])}
          />

          <div className="primary-actions">
            <button
              className="round-btn primary"
              onClick={() => fileInputRef.current?.click()}
              disabled={analyzing}
            >
              <span style={{ fontSize: '1.8rem' }}>📷</span>
              <span>Scan document</span>
            </button>

            <button className="round-btn secondary" onClick={handleHeroSpeak}>
              <span style={{ fontSize: '1.8rem' }}>🎙️</span>
              <span>Speak</span>
            </button>
          </div>

          <div className="secondary-links">
            <button
              className="pill-btn"
              onClick={() => {
                if (fileInputRef.current) {
                  fileInputRef.current.removeAttribute('capture');
                  fileInputRef.current.click();
                }
              }}
            >
              Upload from gallery
            </button>
            <button className="pill-btn accent-outline" onClick={handleDemo}>
              Try demo document
            </button>
          </div>
        </main>
      )}

      <footer className="footer-bar">
        <div className="lang-chips">
          {LANGUAGES.map((l) => (
            <button
              key={l.code}
              className={`lang-chip ${language === l.code ? 'active' : ''}`}
              onClick={() => selectLanguage(l)}
            >
              {l.label}
            </button>
          ))}
        </div>
        <div>Your documents stay private.</div>
      </footer>
    </div>
  );
}
