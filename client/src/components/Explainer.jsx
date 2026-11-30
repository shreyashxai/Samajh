import React, { useState, useEffect } from 'react';
import RingLogo from './RingLogo';
import { detectSpokenLanguage } from '../hooks/useSpeech';

const UI_TEXT = {
  en: {
    summary: 'In Short',
    redFlagTitle: 'Careful! Key Risks',
    sectionOf: 'Part',
    play: 'Listen',
    stop: 'Stop',
    prev: 'Previous',
    next: 'Next',
    slow: 'Speak Slowly',
    askTitle: 'Ask Your Question',
    askPlaceholder: 'e.g. How much will I pay in total? What if I miss an EMI?',
    micBtn: 'Ask by Voice',
    listening: 'Listening...',
    sendBtn: 'Ask',
    consentTitle: 'Consent',
    consentPrompt: 'Do you understand all the terms in this paper and agree?',
    yesVoice: 'Yes, Agree by Voice',
    yesTap: 'Yes, I Understand',
    consentSaved: 'Your consent has been safely recorded.',
    back: '← New Paper',
  },
  hi: {
    summary: 'संक्षेप में',
    redFlagTitle: 'सावधान! मुख्य खतरे',
    sectionOf: 'भाग',
    play: 'सुनें',
    stop: 'रोकें',
    prev: 'पिछला',
    next: 'अगला',
    slow: 'धीरे बोलें',
    askTitle: 'अपना सवाल पूछें',
    askPlaceholder: 'जैसे: कुल कितना देना होगा? या 1 किस्त छूट जाए तो?',
    micBtn: 'बोलकर पूछें',
    listening: 'सुन रहा हूँ...',
    sendBtn: 'पूछें',
    consentTitle: 'सहमति (Consent)',
    consentPrompt: 'क्या आप इस कागज़ की सभी शर्तें समझ गए हैं और सहमत हैं?',
    yesVoice: 'हाँ, बोलकर सहमति दें',
    yesTap: 'हाँ, मैं समझ गया',
    consentSaved: 'आपकी सहमति सुरक्षित दर्ज कर ली गई है।',
    back: '← नया कागज़',
  },
  mr: {
    summary: 'थोडक्यात',
    redFlagTitle: 'सावधान! मुख्य धोके',
    sectionOf: 'भाग',
    play: 'ऐका',
    stop: 'थांबवा',
    prev: 'मागील',
    next: 'पुढील',
    slow: 'हळू बोला',
    askTitle: 'तुमचा प्रश्न विचारा',
    askPlaceholder: 'उदा: एकूण किती भरावे लागतील?',
    micBtn: 'बोलून विचारा',
    listening: 'ऐकत आहे...',
    sendBtn: 'विचारा',
    consentTitle: 'संमती (Consent)',
    consentPrompt: 'तुम्हाला या कागदातील सर्व अटी समजल्या आहेत आणि मान्य आहेत का?',
    yesVoice: 'हो, बोलून संमती द्या',
    yesTap: 'हो, मला समजले',
    consentSaved: 'तुमची संमती सुरक्षित नोंदवली गेली आहे.',
    back: '← नवीन कागद',
  },
  ta: {
    summary: 'சுருக்கம்',
    redFlagTitle: 'கவனம்! முக்கிய எச்சரிக்கைகள்',
    sectionOf: 'பகுதி',
    play: 'கேளுங்கள்',
    stop: 'நிறுத்து',
    prev: 'முந்தைய',
    next: 'அடுத்த',
    slow: 'மெதுவாக',
    askTitle: 'உங்கள் கேள்வியைக் கேளுங்கள்',
    askPlaceholder: 'உதா: மொத்தம் எவ்வளவு கட்ட வேண்டும்?',
    micBtn: 'பேசி கேளுங்கள்',
    listening: 'கேட்கிறேன்...',
    sendBtn: 'கேள்',
    consentTitle: 'சம்மதம் (Consent)',
    consentPrompt: 'இந்த பத்திரத்தின் விதிமுறைகளை நீங்கள் புரிந்துகொண்டு சம்மதிக்கிறீர்களா?',
    yesVoice: 'ஆம், பேசி சம்மதம் அளிக்கவும்',
    yesTap: 'ஆம், புரிந்தது',
    consentSaved: 'உங்கள் சம்மதம் பாதுகாப்பாக பதிவு செய்யப்பட்டது.',
    back: '← புதிய பத்திரம்',
  },
};

export default function Explainer({ doc, language, onLanguageChange, speech, onBack }) {
  const t = UI_TEXT[language] || UI_TEXT.en;
  const sections = doc.sections || [];
  const [sectionIdx, setSectionIdx] = useState(0);
  const [question, setQuestion] = useState('');
  const [qaReply, setQaReply] = useState(null);
  const [loadingAsk, setLoadingAsk] = useState(false);
  const [consentRecord, setConsentRecord] = useState(null);
  const [voiceError, setVoiceError] = useState('');

  useEffect(() => {
    speech.speak(doc.summary);
    return () => speech.stopSpeaking();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [doc._id]);

  const currentSection = sections[sectionIdx];
  const ringState = speech.isListening
    ? 'listening'
    : speech.isSpeaking
    ? 'speaking'
    : 'idle';

  const handleAsk = async (qText) => {
    const clean = (qText || question).trim();
    if (!clean) return;
    const detectedLang = detectSpokenLanguage(clean);
    const activeLang = detectedLang || language;
    if (detectedLang && detectedLang !== language && onLanguageChange) {
      onLanguageChange(detectedLang);
    }
    setLoadingAsk(true);
    setVoiceError('');
    try {
      const res = await fetch('/api/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: clean,
          language: activeLang,
          documentContext: doc.extractedText,
          isDemo: Boolean(doc.isDemo),
        }),
      });
      const data = await res.json();
      if (data.keyMissing) {
        setQaReply({ answer: data.message, clauseRef: 'API key not set' });
      } else {
        setQaReply(data);
        speech.speak(data.answer);
      }
    } catch {
      setQaReply({ answer: 'Network error. Please try again.' });
    } finally {
      setLoadingAsk(false);
    }
  };

  const handleMicAsk = () => {
    setVoiceError('');
    speech.listen(
      (transcript) => {
        setQuestion(transcript);
        handleAsk(transcript);
      },
      (err) => setVoiceError(err)
    );
  };

  const handleConsent = async (spokenText) => {
    try {
      const res = await fetch('/api/consent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          documentId: doc._id || 'demo',
          extractedText: doc.extractedText,
          language,
          spokenConfirmation: spokenText || 'Yes, I understand and agree',
          agreed: true,
        }),
      });
      const data = await res.json();
      setConsentRecord(data.consent);
      speech.speak(t.consentSaved);
    } catch {
      setVoiceError('Could not save consent.');
    }
  };

  const handleVoiceConsent = () => {
    setVoiceError('');
    speech.speak(t.consentPrompt, () => {
      speech.listen(
        (transcript) => handleConsent(transcript),
        (err) => setVoiceError(err)
      );
    });
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <button className="pill-btn" onClick={() => { speech.stopSpeaking(); onBack(); }}>
          {t.back}
        </button>
        <button
          className={`pill-btn ${speech.slowMode ? 'accent-outline' : ''}`}
          onClick={() => speech.setSlowMode(!speech.slowMode)}
        >
          🐢 {t.slow} {speech.slowMode ? 'ON' : 'OFF'}
        </button>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 10 }}>
        <RingLogo state={ringState} />
      </div>

      <div className="card">
        <h2 style={{ margin: '0 0 8px' }}>{doc.title}</h2>
        <p style={{ margin: '0 0 10px', lineHeight: 1.5 }}>{doc.summary}</p>
        <div className="controls-row">
          <button
            className="pill-btn accent-outline"
            onClick={() => (speech.isSpeaking ? speech.stopSpeaking() : speech.speak(doc.summary))}
          >
            {speech.isSpeaking ? `⏹ ${t.stop}` : `🔊 ${t.play} (${t.summary})`}
          </button>
        </div>

        {doc.keyFacts && (
          <div className="facts-grid">
            {Object.entries(doc.keyFacts).map(([k, v]) => (
              <div className="fact-box" key={k}>
                <div className="fact-label">{k}</div>
                <div className="fact-val">{v}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      {doc.redFlags?.length > 0 && (
        <div className="red-flag-banner">
          <div style={{ marginBottom: 6 }}>⚠️ {t.redFlagTitle}</div>
          {doc.redFlags.map((rf, idx) => (
            <div key={idx} style={{ fontSize: '0.95rem', marginBottom: 4 }}>
              • {rf.message} ({rf.clauseRef})
            </div>
          ))}
          <button
            className="pill-btn"
            style={{ marginTop: 8 }}
            onClick={() => speech.speak(doc.redFlags.map((r) => r.message).join(' '))}
          >
            🔊 {t.play}
          </button>
        </div>
      )}

      {currentSection && (
        <div className="card">
          <div style={{ fontSize: '0.82rem', color: 'var(--muted)', marginBottom: 4 }}>
            {t.sectionOf} {sectionIdx + 1} / {sections.length} • {currentSection.clauseRef}
          </div>
          <h3 style={{ margin: '0 0 8px' }}>{currentSection.title}</h3>
          <p style={{ margin: 0, lineHeight: 1.55 }}>{currentSection.plainText}</p>
          <div className="controls-row">
            <button
              className="pill-btn"
              disabled={sectionIdx === 0}
              onClick={() => {
                const next = sectionIdx - 1;
                setSectionIdx(next);
                speech.speak(sections[next].plainText);
              }}
            >
              ◀ {t.prev}
            </button>
            <button
              className="pill-btn accent-outline"
              onClick={() => speech.speak(currentSection.plainText)}
            >
              🔊 {t.play}
            </button>
            <button
              className="pill-btn"
              disabled={sectionIdx === sections.length - 1}
              onClick={() => {
                const next = sectionIdx + 1;
                setSectionIdx(next);
                speech.speak(sections[next].plainText);
              }}
            >
              {t.next} ▶
            </button>
          </div>
        </div>
      )}

      <div className="card">
        <h3 style={{ margin: '0 0 8px' }}>🎤 {t.askTitle}</h3>
        <button className="pill-btn accent-outline" onClick={handleMicAsk} disabled={loadingAsk}>
          {speech.isListening ? `🎙️ ${t.listening}` : `🎙️ ${t.micBtn}`}
        </button>

        <div className="qa-input-row">
          <input
            className="qa-input"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder={t.askPlaceholder}
            onKeyDown={(e) => e.key === 'Enter' && handleAsk()}
          />
          <button className="pill-btn" onClick={() => handleAsk()} disabled={loadingAsk}>
            {loadingAsk ? '...' : t.sendBtn}
          </button>
        </div>

        {voiceError && <p style={{ color: 'var(--danger-text)', marginTop: 8 }}>{voiceError}</p>}

        {qaReply && (
          <div style={{ marginTop: 12, padding: 12, background: 'var(--surface)', borderRadius: 12 }}>
            <div style={{ fontWeight: 600 }}>{qaReply.answer}</div>
            {qaReply.clauseRef && (
              <div style={{ fontSize: '0.8rem', color: 'var(--muted)', marginTop: 4 }}>
                Ref: {qaReply.clauseRef}
              </div>
            )}
          </div>
        )}
      </div>

      <div className="card">
        <h3 style={{ margin: '0 0 8px' }}>✅ {t.consentTitle}</h3>
        {!consentRecord ? (
          <>
            <p style={{ margin: '0 0 12px' }}>{t.consentPrompt}</p>
            <div className="controls-row">
              <button className="pill-btn accent-outline" onClick={handleVoiceConsent}>
                🎙️ {t.yesVoice}
              </button>
              <button className="pill-btn" onClick={() => handleConsent('Tapped Agree')}>
                👍 {t.yesTap}
              </button>
            </div>
          </>
        ) : (
          <div className="consent-ok">
            <div>{t.consentSaved}</div>
            <div style={{ fontSize: '0.82rem', marginTop: 6 }}>
              Hash: {consentRecord.documentHash} • {new Date(consentRecord.timestamp).toLocaleString()}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
