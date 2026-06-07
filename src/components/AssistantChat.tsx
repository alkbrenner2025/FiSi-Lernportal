import React, { useState, useEffect, useRef } from "react";
import {
  MessageSquare,
  Send,
  X,
  Trash2,
  Sparkles,
  HelpCircle,
  Loader2,
  Minimize2,
  Expand,
  Copy,
  Check,
  BookOpen,
  Terminal,
  Cpu,
  ShieldAlert
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Settings } from "../types";

interface ChatMessage {
  id: string;
  sender: "user" | "bot";
  text: string;
  timestamp: string;
}

// Key for local storage persistence
const LOCAL_STORAGE_CHAT_KEY = "fisi_coach_chat_history";

export interface TopicContext {
  title: string;
  systemPrompt: string;
  suggestedPrompts: string[];
}

export function AssistantChat({
  activeTopicContext,
  onClearTopicContext,
  settings
}: {
  activeTopicContext?: TopicContext | null;
  onClearTopicContext?: () => void;
  settings: Settings;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_CHAT_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to load chat history", e);
      }
    }
    // Default initial message
    return [
      {
        id: "init-msg",
        sender: "bot",
        text: "Hallo! Ich bin dein IHK-Prüfungscoach. 🤖\n\nOb Subnetting, RAID-Level, Linux-Kommandos, Netzwerkplanung oder Fragen zu deinem IHK-Projektantrag – frag mich einfach! Wie kann ich dir heute bei deiner FISI-Vorbereitung helfen?",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ];
  });

  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorStatus, setErrorStatus] = useState<string | null>(null);
  const [isCopiedId, setIsCopiedId] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Quick suggestion prompts for FISI topics
  const suggestions = [
    { label: "Subnetting", text: "Erkläre mir einfach, wie man Subnetting berechnet und wofür man CIDR braucht." },
    { label: "Linux Rechte", text: "Wie funktionieren chmod-Zahlenwerte wie 755 oder 644 bei Linux-Dateiberechtigungen?" },
    { label: "RAID-Level", text: "Was ist der Unterschied zwischen RAID 5 und RAID 10 bezüglich Ausfallsicherheit und Kapazität?" },
    { label: "IHK Zielplanung", text: "Welche Anteile (Stunden) empfiehlt die IHK bei den Projektphasen für den FISI-Antrag?" }
  ];

  // Dynamic suggestions depending on whether a custom topic context is active
  const activeSuggestions = activeTopicContext
    ? activeTopicContext.suggestedPrompts.map((p) => ({ label: p, text: p }))
    : suggestions;

  // Save to LocalStorage whenever message history changes
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_CHAT_KEY, JSON.stringify(messages));
    // Auto-scroll on new messages
    scrollToBottom();
  }, [messages]);

  // Effect to automatically pop open and notify when a topic context is set
  useEffect(() => {
    if (activeTopicContext) {
      setIsOpen(true);
      setIsMinimized(false);
      
      const introMsg: ChatMessage = {
        id: `msg-topic-focus-${Date.now()}`,
        sender: "bot",
        text: `🎯 **Lernfeld-Modus aktiv**: Ich habe mich auf das Thema **"${activeTopicContext.title}"** eingestellt.\n\nDu kannst mich nun alles zu diesem speziellen Thema fragen oder eine der unten vorgeschlagenen IHK-Vertiefungsfragen auswählen!`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, introMsg]);
    }
  }, [activeTopicContext]);

  // Handle auto scroll
  const scrollToBottom = () => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Focus effect when chat opens
  useEffect(() => {
    if (isOpen && !isMinimized) {
      setTimeout(scrollToBottom, 100);
    }
  }, [isOpen, isMinimized]);

  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || inputValue).trim();
    if (!text) return;

    if (!textToSend) {
      setInputValue("");
    }

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
      sender: "user",
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    setIsLoading(true);
    setErrorStatus(null);

    try {
      const systemInstruction = activeTopicContext?.systemPrompt || `Du bist Herr Wagner, ein hochqualifizierter und geduldiger IHK-Prüfer sowie Fachtrainer für die Ausbildung zum Fachinformatiker für Systemintegration (FISI). Deine Aufgabe ist es, den Schülern technische Konzepte der FISI-Ausbildung strukturiert, präzise und fachlich hervorragend auf Deutsch zu erklären. 
      Dein Fokus liegt auf folgenden FISI-Themen:
      1. Netzwerkplanung, Routing, Switching, Subnetting (VLAN, Subnetzmasken, CIDR-Notation, DHCP, DNS, IPsec).
      2. Servertechnologien, Active Directory, Gruppenrichtlinien (GPOs), Virtualisierung (Proxmox, Hyper-V, Docker).
      3. Linux- und Unix-Administration (Rechteverwaltung chmod/chown, systemd, sshd, Cronjobs, Shell-Skripte).
      4. Speicherlösungen & Redundanz (RAID-Level, SAN, NAS, Disaster-Recovery-Backupstrategien).
      5. Wirtschaftliche Aspekte: Make-or-Buy-Vergleich, TCO, Amortisation, Investitionsrechnungen.
      6. IHK-Projektantrag: Aufbau, formelle Kriterien und Stunden-Verteilung (max. 40 Stunden).

      Strukturiere deine Antworten stets leserlich und professionell:
      - Verwende präzise Zwischenüberschriften.
      - Nutze Bullet-Points für Definitionen.
      - Präsentiere Befehle oder Konfigurationsauszüge blockweise in formatierten Code-Blöcken.
      - Gestalte Erklärungen anschaulich, motivierend, hilfsbereit und verständlich.`;

      const useOllama = settings?.useOllamaForAI;
      const response = await fetch(useOllama ? "/api/ollama/chat" : "/api/gemini/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          useOllama
            ? {
                ollamaUrl: settings.ollamaUrl,
                model: settings.selectedOllamaModel || "llama3",
                systemPrompt: systemInstruction,
                history: updatedMessages
              }
            : {
                history: updatedMessages,
                systemInstruction
              }
        )
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Konnte Antwort nicht abrufen.");
      }

      const data = await response.json();
      
      const botMsg: ChatMessage = {
        id: `msg-bot-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
        sender: "bot",
        text: data.text || "Entschuldigung, ich konnte keine Antwort generieren.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (err: any) {
      console.error("Chat request failed:", err);
      setErrorStatus(err.message || "Kommunikationsfehler mit der KI");
      
      const isOllama = settings?.useOllamaForAI;
      const botErrorMsg: ChatMessage = {
        id: `msg-err-${Date.now()}`,
        sender: "bot",
        text: isOllama
          ? `⚠️ **Verbindungsfehler**: ${err.message || "Es konnte keine Verbindung aufgebaut werden."}\n\nBitte prüfen Sie im Bedienfeld unter *System-Optionen*, ob Ihr lokaler Ollama-Server läuft und die API-Adresse **${settings.ollamaUrl}** erreichbar ist.`
          : `⚠️ **Verbindungsfehler**: ${err.message || "Es konnte keine Verbindung aufgebaut werden."}\n\nBitte prüfen Sie im Bedienfeld unter *System-Optionen*, ob Ihr **GEMINI_API_KEY** korrekt gesetzt ist.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, botErrorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearHistory = () => {
    if (window.confirm("Möchtest du den Chat-Verlauf mit dem IHK-Coach wirklich zurücksetzen?")) {
      const initialMsgs: ChatMessage[] = [
        {
          id: "init-msg-reset",
          sender: "bot",
          text: "Chat zurückgesetzt! Ich stehe bereit, um dir bei allen Fachfragen zur FISI-Ausbildung zu helfen. Was möchtest du wissen?",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ];
      setMessages(initialMsgs);
      setErrorStatus(null);
    }
  };

  const handleCopyText = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setIsCopiedId(id);
    setTimeout(() => {
      setIsCopiedId(null);
    }, 2000);
  };

  // Helper function to render message text beautifully with inline code, listing, and code blocks
  const renderMessageContent = (messageId: string, text: string) => {
    // Regex to split by markdown code blocks (```language ... ```)
    const blocks = text.split(/(```[\s\S]*?```)/g);

    return blocks.map((block, idx) => {
      if (block.startsWith("```")) {
        // Code Block
        const lines = block.split("\n");
        const headerLine = lines[0].slice(3).trim(); // extraction of possible language hint e.g. bash
        const codeText = lines.slice(1, -1).join("\n");
        const blockId = `${messageId}-block-${idx}`;

        return (
          <div key={idx} className="my-3 bg-[#090d16] rounded-md border border-slate-700/60 overflow-hidden shadow-inner font-mono text-[11px] leading-relaxed">
            <div className="flex items-center justify-between px-3 py-1.5 bg-[#121926] border-b border-slate-700/50 text-[10px] text-slate-400 font-sans tracking-wide">
              <span className="flex items-center gap-1">
                <Terminal className="w-3.5 h-3.5 text-blue-400" />
                {headerLine || "code-snippet"}
              </span>
              <button
                onClick={() => handleCopyText(codeText, blockId)}
                className="flex items-center gap-1 hover:text-white transition-colors cursor-pointer"
              >
                {isCopiedId === blockId ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-400" />
                    <span className="text-emerald-400 font-semibold">Kopiert!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    <span>Kopieren</span>
                  </>
                )}
              </button>
            </div>
            <pre className="p-3 overflow-x-auto text-emerald-400 max-h-60 whitespace-pre">{codeText}</pre>
          </div>
        );
      } else {
        // Plain text, support inline backticks (`code`) and bold text (**text**)
        // Step 1: Handle bold text
        const boldParts = block.split(/(\*\*.*?\*\*)/g);

        return (
          <span key={idx} className="whitespace-pre-wrap leading-relaxed text-xs">
            {boldParts.map((bPart, bIdx) => {
              if (bPart.startsWith("**") && bPart.endsWith("**")) {
                const innerBold = bPart.slice(2, -2);
                return (
                  <strong key={bIdx} className="font-semibold text-slate-100">
                    {innerBold}
                  </strong>
                );
              } else {
                // Step 2: Handle inline backticks
                const codeParts = bPart.split(/(`.*?`)/g);
                return codeParts.map((cPart, cIdx) => {
                  if (cPart.startsWith("`") && cPart.endsWith("`")) {
                    const innerCode = cPart.slice(1, -1);
                    return (
                      <code
                        key={cIdx}
                        className="bg-[#0f172a] border border-slate-700 px-1 py-0.5 rounded text-blue-300 font-mono text-[10.5px] font-medium"
                      >
                        {innerCode}
                      </code>
                    );
                  } else {
                    return cPart;
                  }
                });
              }
            })}
          </span>
        );
      }
    });
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans" id="ihk-coach-floating-chat">
      <AnimatePresence>
        {/* Toggleable Chat Windows Box */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 30 }}
            transition={{ type: "spring", damping: 20, stiffness: 300 }}
            className={`flex flex-col bg-[#1e293b] border-2 border-slate-700 shadow-2xl rounded-2xl overflow-hidden transition-all duration-300 ${
              isMinimized ? "h-14 w-80 mb-2" : "h-[540px] w-96 mb-2 max-w-[calc(100vw-2rem)]"
            }`}
          >
            {/* Chat Header */}
            <div className="flex items-center justify-between px-4 py-3 bg-[#111827] border-b border-slate-700 select-none">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-blue-500/10 rounded-lg text-blue-400 relative">
                  <Cpu className="w-4.5 h-4.5 shrink-0" />
                  <span className="absolute bottom-0 right-0 w-2 h-2 bg-emerald-500 rounded-full border-1 border-[#111827]"></span>
                </div>
                <div>
                  <h3 className="text-xs font-bold text-slate-100 flex items-center gap-1">
                    FISI-Lehrcoach
                    <span className="text-[9px] bg-blue-600/20 text-blue-400 px-1.5 py-0.2 rounded border border-blue-500/30">IHK</span>
                  </h3>
                  <p className="text-[9.5px] text-slate-400 font-medium">
                    Herr Wagner · {settings?.useOllamaForAI ? `Ollama (${settings.selectedOllamaModel || "llama3"})` : "Gemini 3.5"}
                  </p>
                </div>
              </div>

              {/* Window Controls */}
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setIsMinimized(!isMinimized)}
                  className="p-1 text-slate-400 hover:text-slate-100 rounded hover:bg-slate-800 transition-colors cursor-pointer"
                  title={isMinimized ? "Expandieren" : "Minimieren"}
                >
                  {isMinimized ? <Expand className="w-3.5 h-3.5" /> : <Minimize2 className="w-3.5 h-3.5" />}
                </button>
                <button
                  onClick={handleClearHistory}
                  className="p-1 text-slate-400 hover:text-red-400 rounded hover:bg-slate-800 transition-colors cursor-pointer"
                  title="Verlauf löschen"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1 text-slate-400 hover:text-slate-100 rounded hover:bg-slate-800 transition-colors cursor-pointer"
                  title="Schließen"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Chat Body (Hidden when minimized) */}
            {!isMinimized && (
              <>
                {/* Active Focus Header Banner */}
                {activeTopicContext && (
                  <div className="bg-blue-600/20 px-3 py-2 border-b border-slate-700/60 flex items-center justify-between text-[11px] font-medium text-blue-300">
                    <span className="truncate flex items-center gap-1">
                      <span className="animate-pulse">🎯</span> Fokus: <strong className="text-blue-200">{activeTopicContext.title}</strong>
                    </span>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        if (onClearTopicContext) onClearTopicContext();
                      }}
                      className="text-slate-400 hover:text-red-400 transition-colors ml-2 cursor-pointer font-bold font-sans text-xs px-1 hover:bg-slate-800 rounded"
                      title="Fokus-Modus beenden"
                    >
                      ✕
                    </button>
                  </div>
                )}

                {/* Scrollable messages container */}
                <div
                  ref={scrollContainerRef}
                  className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#121926] scrollbar-thin scrollbar-thumb-slate-800/80"
                >
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex flex-col max-w-[85%] ${
                        msg.sender === "user" ? "ml-auto items-end" : "mr-auto items-start"
                      }`}
                    >
                      <div
                        className={`p-3 rounded-2xl text-slate-200 border shadow-sm ${
                          msg.sender === "user"
                            ? "bg-blue-600 border-blue-500 rounded-br-none text-white text-xs"
                            : "bg-[#1e293b] border-slate-700/80 rounded-bl-none text-xs"
                        }`}
                      >
                        {renderMessageContent(msg.id, msg.text)}
                      </div>
                      <span className="text-[9px] text-slate-500 mt-1 font-mono px-1">
                        {msg.timestamp}
                      </span>
                    </div>
                  ))}

                  {/* Typing Loader Indicator */}
                  {isLoading && (
                    <div className="flex items-center gap-1.5 p-3.5 max-w-[50%] bg-[#1e293b] border border-slate-700 rounded-2xl rounded-bl-none">
                      <Loader2 className="w-4 h-4 text-blue-400 animate-spin" />
                      <span className="text-slate-400 text-[11px] font-medium font-sans">IHK Coach tippt...</span>
                    </div>
                  )}

                  <div ref={messagesEndRef} />
                </div>

                {/* Inline Prompt Suggestion Chips (only when not loading & empty or minimal messages) */}
                {!isLoading && messages.length <= 4 && (
                  <div className="bg-[#111827] px-3.5 py-2.5 border-t border-b border-slate-800">
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-1.5 flex items-center gap-1">
                      <HelpCircle className="w-3 h-3 text-blue-400 shrink-0" /> Fast-Check Themenvorschläge:
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {activeSuggestions.map((sug, i) => (
                        <button
                          key={i}
                          onClick={() => handleSendMessage(sug.text)}
                          className="text-[10px] font-semibold bg-slate-800 hover:bg-blue-600/15 hover:text-blue-400 border border-slate-700 hover:border-blue-500/30 text-slate-300 px-2 py-1 rounded-md transition-all cursor-pointer"
                        >
                          {sug.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Chat Input Bar */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSendMessage();
                  }}
                  className="flex items-center gap-2 p-3 bg-[#111827] border-t border-slate-700"
                >
                  <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    disabled={isLoading}
                    placeholder="Dateirechte, VLANs, Make or Buy..."
                    className="flex-1 bg-[#121926] border border-slate-700/80 text-xs p-2.5 rounded-xl outline-none focus:ring-1 focus:ring-blue-500 text-slate-100 placeholder-slate-500 disabled:opacity-50"
                  />
                  <button
                    type="submit"
                    disabled={isLoading || !inputValue.trim()}
                    className="p-2.5 bg-blue-600 hover:bg-blue-500 disabled:bg-slate-800 disabled:text-slate-600 text-white rounded-xl transition-all shadow-md active:scale-95 disabled:scale-100 cursor-pointer flex items-center justify-center shrink-0"
                  >
                    <Send className="w-4.5 h-4.5" />
                  </button>
                </form>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Primary Floating Action Circular Button trigger */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => {
          setIsOpen(!isOpen);
          if (isMinimized) {
            setIsMinimized(false);
          }
        }}
        className={`flex items-center gap-2 px-4 py-3 rounded-full text-white shadow-xl cursor-pointer select-none transition-all ${
          isOpen
            ? "bg-slate-700 hover:bg-slate-600 border border-slate-600"
            : "bg-gradient-to-tr from-blue-600 to-indigo-600 hover:brightness-110 shadow-blue-500/10"
        }`}
      >
        <div className="relative">
          <MessageSquare className={`w-5 h-5 transition-transform duration-300 ${isOpen ? "rotate-90 scale-90" : ""}`} />
          {!isOpen && (
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-[#121926] animate-ping"></span>
          )}
        </div>
        <span className="text-xs font-bold tracking-tight select-none">
          {isOpen ? "Schließen" : "FISI-Prüfungscoach"}
        </span>
      </motion.button>
    </div>
  );
}
