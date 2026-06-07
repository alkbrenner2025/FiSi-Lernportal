import React, { useState, useEffect, useRef } from "react";
import { Play, Pause, Square, Volume2, VolumeX, Settings, ChevronDown } from "lucide-react";

interface AudioReaderProps {
  textToRead: string;
  title?: string;
}

// Helper to strip markdown and code examples for a smooth natural reading experience
function stripMarkdown(md: string): string {
  if (!md) return "";
  let text = md;
  
  // Remove code blocks completely (reading raw code block is cluttering)
  text = text.replace(/```[\s\S]*?```/g, "");
  
  // Remove inline code snippets
  text = text.replace(/`([^`]+)`/g, "$1");
  
  // Remove markdown headers
  text = text.replace(/^#+\s+/gm, "");
  
  // Remove images
  text = text.replace(/!\[([^\]]*)\]\([^)]+\)/g, "");
  
  // Remove links: [LinkText](url) -> LinkText
  text = text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
  
  // Remove bold/italics
  text = text.replace(/[*_]{1,3}([^*_]+)[*_]{1,3}/g, "$1");
  
  // Remove list items bullets
  text = text.replace(/^\s*[-*+]\s+/gm, "");
  
  // Remove numbered lists numbering keys
  text = text.replace(/^\s*\d+\.\s+/gm, "");
  
  return text.trim();
}

export function AudioReader({ textToRead, title = "Lektion" }: AudioReaderProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [rate, setRate] = useState<number>(1.0);
  const [supported, setSupported] = useState(true);
  
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoice, setSelectedVoice] = useState<SpeechSynthesisVoice | null>(null);
  const [showSettings, setShowSettings] = useState(false);
  
  // Estimated progress tracing
  const [progress, setProgress] = useState(0);
  const totalLengthRef = useRef<number>(0);
  
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  useEffect(() => {
    if (typeof window === "undefined" || !window.speechSynthesis) {
      setSupported(false);
      return;
    }

    const synth = window.speechSynthesis;

    // Load voices
    const updateVoices = () => {
      const allVoices = synth.getVoices();
      // Prioritize German native voices
      const germanVoices = allVoices.filter(v => v.lang.startsWith("de"));
      setVoices(germanVoices.length > 0 ? germanVoices : allVoices);
      
      // Auto-choose a good German voice if available
      if (germanVoices.length > 0) {
        // Prefer Google Deutsch or Microsoft Hedda or natural-sounding
        const preferred = germanVoices.find(v => v.name.toLowerCase().includes("natural") || v.name.toLowerCase().includes("google")) || germanVoices[0];
        setSelectedVoice(preferred);
      } else if (allVoices.length > 0) {
        setSelectedVoice(allVoices[0]);
      }
    };

    updateVoices();
    if (synth.onvoiceschanged !== undefined) {
      synth.onvoiceschanged = updateVoices;
    }

    // Force clear any pending utterance on mount/unmount
    return () => {
      synth.cancel();
    };
  }, []);

  // Handle source text shifts
  useEffect(() => {
    stopReading();
  }, [textToRead]);

  const startReading = () => {
    if (!supported || !textToRead) return;

    const synth = window.speechSynthesis;
    synth.cancel(); // Reset previous outputs

    const cleanText = stripMarkdown(textToRead);
    if (!cleanText) return;

    totalLengthRef.current = cleanText.length;
    setProgress(0);

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utteranceRef.current = utterance;

    // Confiugure voice
    if (selectedVoice) {
      utterance.voice = selectedVoice;
    }
    // Set German lang default
    utterance.lang = selectedVoice?.lang || "de-DE";
    utterance.rate = rate;

    // Event hooks
    utterance.onstart = () => {
      setIsPlaying(true);
      setIsPaused(false);
    };

    utterance.onend = () => {
      setIsPlaying(false);
      setIsPaused(false);
      setProgress(100);
    };

    utterance.onerror = (e) => {
      console.warn("SpeechSynthesis error:", e);
      setIsPlaying(false);
      setIsPaused(false);
    };

    // Keep track of character boundaries to draw accurate reading progress bar
    utterance.onboundary = (event) => {
      if (event.name === "word" && totalLengthRef.current > 0) {
        const percent = Math.min(Math.round((event.charIndex / totalLengthRef.current) * 100), 100);
        setProgress(percent);
      }
    };

    synth.speak(utterance);
  };

  const pauseReading = () => {
    if (!supported) return;
    const synth = window.speechSynthesis;
    if (isPlaying && !isPaused) {
      synth.pause();
      setIsPaused(true);
    }
  };

  const resumeReading = () => {
    if (!supported) return;
    const synth = window.speechSynthesis;
    if (isPlaying && isPaused) {
      synth.resume();
      setIsPaused(false);
    } else if (!isPlaying) {
      startReading();
    }
  };

  const stopReading = () => {
    if (!supported) return;
    const synth = window.speechSynthesis;
    synth.cancel();
    setIsPlaying(false);
    setIsPaused(false);
    setProgress(0);
  };

  const handleRateChange = (newRate: number) => {
    setRate(newRate);
    if (isPlaying) {
      // Re-trigger reader with the new speed setting to avoid stale queue state
      const synth = window.speechSynthesis;
      const cleanText = stripMarkdown(textToRead);
      const wasPaused = isPaused;
      
      synth.cancel();
      
      const utterance = new SpeechSynthesisUtterance(cleanText);
      utteranceRef.current = utterance;
      if (selectedVoice) utterance.voice = selectedVoice;
      utterance.lang = selectedVoice?.lang || "de-DE";
      utterance.rate = newRate;
      
      utterance.onstart = () => {
        setIsPlaying(true);
        setIsPaused(wasPaused);
        if (wasPaused) synth.pause();
      };
      utterance.onend = () => {
        setIsPlaying(false);
        setIsPaused(false);
        setProgress(100);
      };
      utterance.onerror = () => {
        setIsPlaying(false);
        setIsPaused(false);
      };
      utterance.onboundary = (event) => {
        if (event.name === "word" && totalLengthRef.current > 0) {
          const percent = Math.min(Math.round((event.charIndex / totalLengthRef.current) * 100), 100);
          setProgress(percent);
        }
      };
      synth.speak(utterance);
    }
  };

  const handleVoiceChange = (voiceName: string) => {
    const found = voices.find(v => v.name === voiceName);
    if (found) {
      setSelectedVoice(found);
      if (isPlaying) {
        // Soft reboot speaker to pick up the updated voice configuration instantly
        setTimeout(() => startReading(), 50);
      }
    }
  };

  if (!supported) {
    return (
      <div className="bg-slate-900/40 border border-slate-800 p-3.5 rounded-lg flex items-center justify-between text-[11px] text-slate-400">
        <div className="flex items-center gap-2">
          <VolumeX className="w-4 h-4 text-slate-500" />
          <span>Vorlesefunktion (TTS) wird in diesem Browser-Modus nicht unterstützt.</span>
        </div>
      </div>
    );
  }

  return (
    <div id="audio-reader-pane" className="bg-[#111827]/85 border border-slate-700/80 rounded-xl p-4 shadow-xl space-y-3 relative overflow-hidden">
      {/* Background glow when active */}
      {isPlaying && (
        <div className="absolute inset-0 bg-blue-500/5 pointer-events-none animate-pulse" />
      )}

      {/* Main Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        {/* Left: Info state */}
        <div className="flex items-center gap-2.5">
          <div className={`p-2 rounded-lg transition-colors shrink-0 ${
            isPlaying && !isPaused ? "bg-amber-500/20 text-amber-400 animate-bounce" : "bg-slate-800 text-slate-400"
          }`}>
            <Volume2 className="w-4.5 h-4.5" />
          </div>
          <div>
            <h4 className="text-[11px] font-bold text-slate-200 tracking-wide uppercase font-mono">Audio-Lernbegleiter</h4>
            <div className="flex items-center gap-2">
              <span className="text-[10px] text-slate-400 max-w-[210px] truncate block">
                {isPlaying ? `Lese vor: ${title}` : "Tippe auf Wiedergabe, um vorzulesen."}
              </span>
              {isPlaying && !isPaused && (
                <div className="flex items-center gap-0.5">
                  <span className="w-1 h-3 bg-amber-400 rounded-full animate-[ping_1.2s_infinite]" />
                  <span className="w-1 h-2 bg-amber-400/80 rounded-full animate-[ping_1.2s_infinite_0.2s]" />
                  <span className="w-1 h-1 bg-amber-400/60 rounded-full animate-[ping_1.2s_infinite_0.4s]" />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right: Sound Control Buttons */}
        <div className="flex items-center gap-2 self-end sm:self-center">
          {isPlaying && !isPaused ? (
            <button
              onClick={pauseReading}
              className="bg-slate-800 hover:bg-slate-750 border border-slate-700 text-slate-200 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors flex items-center gap-1.5 select-none"
              title="Pause"
            >
              <Pause className="w-3.5 h-3.5 text-slate-400" />
              <span>Pause</span>
            </button>
          ) : (
            <button
              onClick={resumeReading}
              className="bg-amber-500 hover:bg-amber-400 text-slate-950 px-3 border border-amber-600/20 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors flex items-center gap-1.5 select-none"
              title="Abspielen / Fortsetzen"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>{isPaused ? "Fortsetzen" : "Vorlesen"}</span>
            </button>
          )}

          {isPlaying && (
            <button
              onClick={stopReading}
              className="bg-red-950/40 border border-red-900/50 text-red-400 hover:bg-red-950/60 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors flex items-center gap-1.5 select-none"
              title="Stoppen"
            >
              <Square className="w-3.5 h-3.5 fill-current text-red-500" />
              <span>Stop</span>
            </button>
          )}

          <button
            onClick={() => setShowSettings(!showSettings)}
            className={`border px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer text-slate-400 flex items-center justify-center ${
              showSettings ? "bg-slate-700/80 border-slate-500 text-slate-100" : "bg-slate-800 border-slate-700 hover:bg-slate-750"
            }`}
            title="Einstellungen"
          >
            <Settings className={`w-4 h-4 ${isPlaying && !isPaused ? "animate-[spin_10s_linear_infinite]" : ""}`} />
          </button>
        </div>
      </div>

      {/* Progress bar */}
      {isPlaying && (
        <div className="space-y-1.5">
          <div className="w-full bg-slate-850 h-1.5 rounded-full overflow-hidden">
            <div
              className="bg-gradient-to-r from-amber-500 to-amber-400 h-full rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex justify-between items-center text-[9px] text-slate-500 font-mono">
            <span>START</span>
            <span>{progress}% GELESEN</span>
            <span>ENDE</span>
          </div>
        </div>
      )}

      {/* Expandable Advanced Options (Voice & Speed Controls) */}
      {showSettings && (
        <div className="pt-3 border-t border-slate-800/80 grid grid-cols-1 sm:grid-cols-2 gap-4 animate-fade-in text-xs">
          {/* Rate Controller */}
          <div className="space-y-1.5">
            <label className="text-[10px] text-slate-400 uppercase tracking-wider font-mono font-bold block">
              Sprechgeschwindigkeit ({rate.toFixed(2)}x)
            </label>
            <div className="flex gap-1">
              {[0.8, 1.0, 1.25, 1.5, 1.8].map((speed) => (
                <button
                  key={speed}
                  onClick={() => handleRateChange(speed)}
                  className={`flex-1 text-[10px] py-1 rounded cursor-pointer transition-all border font-mono font-bold ${
                    rate === speed
                      ? "bg-amber-500/20 text-amber-400 border-amber-500/40"
                      : "bg-slate-800 text-slate-400 border-slate-700/50 hover:bg-slate-750 hover:text-slate-200"
                  }`}
                >
                  {speed.toFixed(2)}x
                </button>
              ))}
            </div>
          </div>

          {/* Voice Picker */}
          <div className="space-y-1.5">
            <label className="text-[10px] text-slate-400 uppercase tracking-wider font-mono font-bold block">
              Sprecherstimme / Akzent
            </label>
            {voices.length === 0 ? (
              <span className="text-[10px] text-slate-500 block italic pt-1">
                Suche nach Stimmen im System...
              </span>
            ) : (
              <div className="relative">
                <select
                  value={selectedVoice?.name || ""}
                  onChange={(e) => handleVoiceChange(e.target.value)}
                  className="w-full bg-[#111827] border border-slate-700 rounded-lg py-1.5 pl-2.5 pr-8 text-[11px] text-slate-300 focus:outline-none focus:border-amber-500 appearance-none cursor-pointer"
                >
                  {voices.map((v, index) => (
                    <option key={index} value={v.name}>
                      {v.name} ({v.lang}) {v.localService ? "🔍 Lokal" : ""}
                    </option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-2 flex items-center pointer-events-none text-slate-400">
                  <ChevronDown className="w-3 h-3" />
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
