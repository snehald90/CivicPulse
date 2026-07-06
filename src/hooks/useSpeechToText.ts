import { useState, useEffect } from 'react';

export const useSpeechToText = (onResult: (text: string) => void) => {
  const [isListening, setIsListening] = useState(false);
  const [recognition, setRecognition] = useState<any>(null);

  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      const rec = new SpeechRecognition();
      rec.continuous = false;
      rec.interimResults = false;
      rec.lang = 'en-IN';

      rec.onstart = () => setIsListening(true);
      rec.onend = () => setIsListening(false);
      rec.onresult = (event: any) => {
        const text = event.results[0][0].transcript;
        onResult(text);
      };
      setRecognition(rec);
    }
  }, [onResult]);

  const startListening = () => recognition && recognition.start();
  const stopListening = () => recognition && recognition.stop();

  return { isListening, startListening, stopListening, hasSupport: !!recognition };
};