
import React, { useState, useRef } from 'react';
import { GoogleGenAI, Modality, LiveServerMessage } from "@google/genai";
import { Language } from '../types';
import { t } from '../i18n';
import { Mic, MicOff, Send, Volume2, X } from 'lucide-react';
import { decodeBase64, encodeBase64, decodeAudioData } from '../services/audioService';

interface MitraAssistantProps {
  language: Language;
  onClose: () => void;
}

const MitraAssistant: React.FC<MitraAssistantProps> = ({ language, onClose }) => {
  const [query, setQuery] = useState('');
  const [answer, setAnswer] = useState(t('mitraIntro', language));
  const [isLoading, setIsLoading] = useState(false);
  const [isLiveMode, setIsLiveMode] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const audioContextRef = useRef<AudioContext | null>(null);
  const liveSessionRef = useRef<any>(null);
  const nextStartTimeRef = useRef(0);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());

  const handleAsk = async () => {
    if (!query.trim()) return;
    setIsLoading(true);
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Resident query in ${language}: "${query}". Be helpful and keep it under 40 words.`,
      });
      setAnswer(response.text);
    } catch (e) {
      setAnswer("Sorry, I'm having trouble connecting right now.");
    } finally {
      setIsLoading(false);
      setQuery('');
    }
  };

  const startLiveMode = async () => {
    try {
      setIsLiveMode(true);
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const inputCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
      const outputCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      audioContextRef.current = outputCtx;
      
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const sessionPromise = ai.live.connect({
        model: 'gemini-3.1-flash-live-preview',
        callbacks: {
          onopen: () => {
            const source = inputCtx.createMediaStreamSource(stream);
            const scriptProcessor = inputCtx.createScriptProcessor(4096, 1, 1);
            scriptProcessor.onaudioprocess = (e) => {
              const inputData = e.inputBuffer.getChannelData(0);
              const int16 = new Int16Array(inputData.length);
              for (let i = 0; i < inputData.length; i++) int16[i] = inputData[i] * 32768;
              const base64Data = encodeBase64(new Uint8Array(int16.buffer));
              // Correct: Use sessionPromise and sendRealtimeInput with audio field
              sessionPromise.then(s => s.sendRealtimeInput({ 
                audio: { data: base64Data, mimeType: 'audio/pcm;rate=16000' } 
              }));
            };
            source.connect(scriptProcessor);
            scriptProcessor.connect(inputCtx.destination);
          },
          onmessage: async (msg: LiveServerMessage) => {
            const audioData = msg.serverContent?.modelTurn?.parts[0]?.inlineData?.data;
            if (audioData) {
              setIsSpeaking(true);
              nextStartTimeRef.current = Math.max(nextStartTimeRef.current, outputCtx.currentTime);
              const buffer = await decodeAudioData(decodeBase64(audioData), outputCtx, 24000, 1);
              const source = outputCtx.createBufferSource();
              source.buffer = buffer;
              source.connect(outputCtx.destination);
              source.onended = () => {
                sourcesRef.current.delete(source);
                if (sourcesRef.current.size === 0) setIsSpeaking(false);
              };
              source.start(nextStartTimeRef.current);
              nextStartTimeRef.current += buffer.duration;
              sourcesRef.current.add(source);
            }

            // Handle interruption signal from the model
            if (msg.serverContent?.interrupted) {
              for (const source of sourcesRef.current.values()) {
                source.stop();
              }
              sourcesRef.current.clear();
              nextStartTimeRef.current = 0;
              setIsSpeaking(false);
            }
          },
          // Fixed: Added mandatory onerror callback
          onerror: (e: ErrorEvent) => {
            console.debug('Live session error:', e);
            setIsLiveMode(false);
          },
          // Fixed: Added mandatory onclose callback
          onclose: (e: CloseEvent) => {
            console.debug('Live session closed:', e);
            setIsLiveMode(false);
          },
        },
        config: {
          responseModalities: [Modality.AUDIO],
          systemInstruction: `You are Mitra, an official assistant at the Bangalore One e-Seva center. Speak in ${language}.`,
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Zephyr' } }
          }
        }
      });
      liveSessionRef.current = await sessionPromise;
    } catch (err) {
      console.error(err);
      setIsLiveMode(false);
    }
  };

  const stopLiveMode = () => {
    setIsLiveMode(false);
    if (liveSessionRef.current) liveSessionRef.current.close();
    if (audioContextRef.current) audioContextRef.current.close();
    // Clean up any remaining audio sources
    for (const source of sourcesRef.current.values()) {
      source.stop();
    }
    sourcesRef.current.clear();
  };

  return (
    <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-end justify-center p-4">
      <div className="bg-white w-full max-w-md rounded-[40px] p-8 shadow-2xl animate-in slide-in-from-bottom-10">
        <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-4">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-xl ${isLiveMode ? 'bg-red-500' : 'bg-blue-600'}`}>
                    {isLiveMode ? <Mic className="animate-pulse" /> : <Volume2 />}
                </div>
                <div>
                    <h3 className="text-lg font-black text-gray-900 leading-none">Citizen Mitra</h3>
                    <p className="text-[10px] font-bold uppercase tracking-widest mt-1 text-gray-400">AI Node IND-BLR</p>
                </div>
            </div>
            <button onClick={onClose} className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors">
                <X size={20} className="text-gray-500" />
            </button>
        </div>

        <div className={`p-6 rounded-3xl border mb-6 min-h-[120px] flex items-center text-center transition-all ${isLiveMode ? 'bg-red-50 border-red-100' : 'bg-blue-50/50 border-blue-100'}`}>
            <p className="text-sm font-medium leading-relaxed italic text-gray-800 w-full">
              {isLiveMode ? (isSpeaking ? "Mitra is speaking..." : "Listening...") : `"${answer}"`}
            </p>
        </div>

        <div className="flex gap-3">
            {!isLiveMode ? (
              <>
                <input 
                  type="text" 
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t('askAnything', language)}
                  className="flex-1 bg-gray-50 border border-gray-100 p-4 rounded-2xl outline-none"
                />
                <button onClick={handleAsk} className="bg-blue-600 text-white p-4 rounded-2xl shadow-lg"><Send size={20} /></button>
                <button onClick={startLiveMode} className="bg-indigo-600 text-white p-4 rounded-2xl shadow-lg"><Mic size={20} /></button>
              </>
            ) : (
              <button 
                onClick={stopLiveMode}
                className="w-full bg-red-600 text-white py-4 rounded-2xl font-black shadow-lg flex items-center justify-center gap-2"
              >
                <MicOff size={20} /> Stop Voice Conversation
              </button>
            )}
        </div>
      </div>
    </div>
  );
};

export default MitraAssistant;
