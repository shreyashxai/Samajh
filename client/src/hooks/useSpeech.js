import { useState, useRef, useCallback } from 'react';

const LANG_CODES = {
  en: 'en-IN',
  hi: 'hi-IN',
  mr: 'mr-IN',
  ta: 'ta-IN',
};

export function detectSpokenLanguage(text = '') {
  const t = text.toLowerCase();
  if (/[\u0B80-\u0BFF]/.test(text) || t.includes('tamil') || t.includes('தமிழ்')) return 'ta';
  if (t.includes('marathi') || t.includes('मराठी')) return 'mr';
  if (/[\u0900-\u097F]/.test(text) || t.includes('hindi') || t.includes('हिन्दी') || t.includes('हिंदी')) return 'hi';
  if (t.includes('english')) return 'en';
  return null;
}

export function useSpeech(language = 'hi') {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [slowMode, setSlowMode] = useState(false);
  const recognitionRef = useRef(null);

  const stopSpeaking = useCallback(() => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  }, []);

  const speak = useCallback(
    (text, onEnd) => {
      if (!text || !('speechSynthesis' in window)) {
        if (onEnd) onEnd();
        return;
      }
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = LANG_CODES[language] || 'en-IN';
      utterance.rate = slowMode ? 0.75 : 0.95;
      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => {
        setIsSpeaking(false);
        if (onEnd) onEnd();
      };
      utterance.onerror = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utterance);
    },
    [language, slowMode]
  );

  const listen = useCallback(
    (onResult, onError) => {
      stopSpeaking();
      const SpeechRecognition =
        window.SpeechRecognition || window.webkitSpeechRecognition;

      if (!SpeechRecognition) {
        if (onError) onError('Speech recognition not supported in this browser. Please type your question.');
        return;
      }

      const recognition = new SpeechRecognition();
      recognition.lang = LANG_CODES[language] || 'en-IN';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => setIsListening(true);
      recognition.onresult = (event) => {
        const transcript = event.results?.[0]?.[0]?.transcript || '';
        setIsListening(false);
        if (onResult) onResult(transcript);
      };
      recognition.onerror = (event) => {
        setIsListening(false);
        if (onError) onError(event.error || 'Could not hear clearly. Please try again.');
      };
      recognition.onend = () => setIsListening(false);

      recognitionRef.current = recognition;
      recognition.start();
    },
    [language, stopSpeaking]
  );

  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
    setIsListening(false);
  }, []);

  return {
    isSpeaking,
    isListening,
    slowMode,
    setSlowMode,
    speak,
    stopSpeaking,
    listen,
    stopListening,
  };
}
