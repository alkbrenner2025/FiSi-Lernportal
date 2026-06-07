/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Settings2, Cpu, Plus, Save, Trash2, ListPlus, RefreshCw, Check, Sparkles, User } from "lucide-react";
import { Settings, TopicModule, Lesson, ExerciseType } from "../types";

interface SettingsPanelProps {
  settings: Settings;
  onSaveSettings: (settings: Settings) => void;
  onAddCustomModule: (module: TopicModule) => void;
  customModules: TopicModule[];
  onDeleteCustomModule: (id: string) => void;
}

export function SettingsPanel({
  settings,
  onSaveSettings,
  onAddCustomModule,
  customModules,
  onDeleteCustomModule
}: SettingsPanelProps) {
  const [localSettings, setLocalSettings] = useState<Settings>({ ...settings });
  const [loadingModels, setLoadingModels] = useState(false);
  const [loadError, setLoadError] = useState("");
  const [showSavedMsg, setShowSavedMsg] = useState(false);

  // Custom module builder state
  const [newTitle, setNewTitle] = useState("");
  const [newDesc, setNewDesc] = useState("");
  const [newLessonTitle, setNewLessonTitle] = useState("");
  const [newLessonContent, setNewLessonContent] = useState("");

  // Question builder state
  const [mcQuestion, setMcQuestion] = useState("");
  const [mcOptions, setMcOptions] = useState(["", ""]);
  const [mcCorrect, setMcCorrect] = useState(0);

  const fetchOllamaModels = async () => {
    setLoadingModels(true);
    setLoadError("");
    try {
      const response = await fetch("/api/ollama/models", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ollamaUrl: localSettings.ollamaUrl })
      });

      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.error || "Ollama models fetch failed");
      }

      const data = await response.json();
      const loaded: string[] = data.models || [];
      if (loaded.length === 0) {
        throw new Error("Keine Modelle von Ollama zurückgegeben. Haben Sie Modelle mit 'ollama pull x' heruntergeladen?");
      }

      const updated = {
        ...localSettings,
        availableModels: loaded,
        selectedOllamaModel: loaded[0] || localSettings.selectedOllamaModel
      };
      setLocalSettings(updated);
      onSaveSettings(updated);
    } catch (err: any) {
      console.warn(err);
      setLoadError(err.message || "Verbindung fehlgeschlagen. Prüfen Sie, ob Ollama läuft.");
    } finally {
      setLoadingModels(false);
    }
  };

  const handleSaveSettings = () => {
    onSaveSettings(localSettings);
    setShowSavedMsg(true);
    setTimeout(() => setShowSavedMsg(false), 3000);
  };

  const handleAddOption = () => {
    setMcOptions([...mcOptions, ""]);
  };

  const handleOptionChange = (idx: number, text: string) => {
    const updated = [...mcOptions];
    updated[idx] = text;
    setMcOptions(updated);
  };

  const handleCreateModule = () => {
    if (!newTitle.trim() || !newLessonTitle.trim()) {
      alert("Titel des Themenfelds und mindestens ein Lektionstitel sind erforderlich.");
      return;
    }

    // Build default custom lesson structure
    const customLesson: Lesson = {
      id: `custom-les-${Date.now()}`,
      title: newLessonTitle,
      description: "Eine vom Administrator erstellte Lektion.",
      contentMarkdown: newLessonContent || "# Neues Thema\nLies dich hier in das Thema ein.",
      exercises: mcQuestion.trim() ? [
        {
          id: `custom-ex-${Date.now()}`,
          title: "Themenüberprüfung",
          type: ExerciseType.MULTIPLE_CHOICE,
          xpReward: 20,
          multipleChoice: {
            question: mcQuestion,
            options: mcOptions.filter(o => o.trim() !== ""),
            correctAnswerIndex: mcCorrect,
            explanation: "Dies ist die korrekte Antwort gem. Ihrer Erstellung."
          }
        }
      ] : []
    };

    const newModule: TopicModule = {
      id: `custom-mod-${Date.now()}`,
      title: newTitle,
      description: newDesc || "Vom Nutzer definiertes Zusatzthemenfeld.",
      icon: "ListPlus",
      isCustom: true,
      lessons: [customLesson]
    };

    onAddCustomModule(newModule);

    // Reset fields
    setNewTitle("");
    setNewDesc("");
    setNewLessonTitle("");
    setNewLessonContent("");
    setMcQuestion("");
    setMcOptions(["", ""]);
    setMcCorrect(0);
    alert("Neues Themenfeld erfolgreich angelegt!");
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-5xl mx-auto" id="settings-view">
      {/* AI, Ollama and Personal options */}
      <div className="space-y-6">
        <div className="bg-[#1e293b] border border-slate-700 rounded-lg p-5 space-y-4 shadow-md">
          <h3 className="text-sm font-semibold border-b border-slate-700 pb-2 text-slate-350 flex items-center gap-1.5">
            <User className="w-4 h-4 text-emerald-400" />
            Nutzerprofil & Personalisierung
          </h3>

          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-1.5">Dein Name für Zertifikate / Berichte:</label>
            <input
              type="text"
              className="w-full bg-[#0f172a] border border-slate-700 text-xs p-2.5 rounded focus:ring-1 focus:ring-emerald-500 outline-none text-slate-200 font-sans"
              value={localSettings.userName}
              onChange={(e) => setLocalSettings({ ...localSettings, userName: e.target.value })}
            />
          </div>
        </div>

        <div className="bg-[#1e293b] border border-slate-700 rounded-lg p-5 space-y-4 shadow-md">
          <h3 className="text-sm font-semibold border-b border-slate-700 pb-2 text-slate-355 flex items-center gap-1.5">
            <Cpu className="w-4 h-4 text-blue-400" />
            Künstliche Intelligenz (Modell-Einstellungen)
          </h3>

          <div className="space-y-3">
            <label className="flex items-center gap-2.5 cursor-pointer select-none">
              <input
                type="checkbox"
                className="w-4 h-4 rounded text-blue-500 bg-[#0f172a] border-slate-700 focus:ring-0 cursor-pointer"
                checked={localSettings.useOllamaForAI}
                onChange={(e) => setLocalSettings({ ...localSettings, useOllamaForAI: e.target.checked })}
              />
              <span className="text-xs text-slate-300 font-semibold">Lokal laufendes Ollama Modell verwenden</span>
            </label>
            <p className="text-[10px] text-slate-400 leading-normal pl-6 font-sans">
              Ist diese Option deaktiviert, nutzt das Lernportal automatisch den server-seitig konfigurierten Google Gemini Assistant.
            </p>
          </div>

          {localSettings.useOllamaForAI && (
            <div className="border border-slate-700 p-4 rounded bg-[#0f172a] space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Ollama API-Adresse:</label>
                <input
                  type="text"
                  className="w-full bg-[#1e293b] border border-slate-700 text-xs p-2.5 rounded font-mono text-slate-200 focus:ring-1 focus:ring-blue-500 outline-none"
                  value={localSettings.ollamaUrl}
                  onChange={(e) => setLocalSettings({ ...localSettings, ollamaUrl: e.target.value })}
                  placeholder="http://localhost:11434"
                />
              </div>

              <div className="flex gap-2">
                <button
                  onClick={fetchOllamaModels}
                  disabled={loadingModels}
                  className="text-xs bg-slate-800 hover:bg-slate-700 disabled:bg-[#0f172a] text-slate-200 py-2 px-3 rounded flex items-center gap-1 transition-colors cursor-pointer"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${loadingModels ? "animate-spin" : ""}`} />
                  <span>Modelle laden</span>
                </button>

                {localSettings.availableModels.length > 0 && (
                  <div className="flex-1">
                    <select
                      className="w-full bg-[#1e293b] border border-slate-700 text-xs p-2 rounded text-slate-200 focus:ring-1 focus:ring-blue-500 outline-none"
                      value={localSettings.selectedOllamaModel}
                      onChange={(e) => setLocalSettings({ ...localSettings, selectedOllamaModel: e.target.value })}
                    >
                      {localSettings.availableModels.map((m) => (
                        <option key={m} value={m}>{m}</option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              {loadError && (
                <p className="text-[10px] text-amber-500 leading-normal bg-amber-950/20 border border-amber-900/40 p-2.5 rounded font-mono">
                  {loadError}
                </p>
              )}
            </div>
          )}

          <div className="flex items-center justify-between pt-2">
            {showSavedMsg ? (
              <span className="text-xs text-emerald-400 font-semibold flex items-center gap-1 leading-none">
                <Check className="w-4 h-4" /> gespeichert
              </span>
            ) : <span />}

            <button
              onClick={handleSaveSettings}
              className="text-xs bg-blue-600 hover:bg-blue-500 text-white font-bold py-2 px-4.5 rounded transition-colors cursor-pointer"
            >
              Speichern & Aktivieren
            </button>
          </div>
        </div>

        {/* List of Custom added Modules */}
        {customModules.length > 0 && (
          <div className="bg-[#1e293b] border border-slate-700 rounded-lg p-5 space-y-3 shadow-md">
            <h3 className="text-sm font-semibold border-b border-slate-700 pb-2 text-slate-300">
              Eigene / Benutzerdefinierte Themenfelder ({customModules.length})
            </h3>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {customModules.map((m) => (
                <div key={m.id} className="flex items-center justify-between p-2.5 bg-[#0f172a] rounded border border-slate-705">
                  <div>
                    <p className="text-xs font-semibold text-slate-200">{m.title}</p>
                    <p className="text-[10px] text-slate-400">{m.lessons.length} Lektion(en)</p>
                  </div>
                  <button
                    onClick={() => onDeleteCustomModule(m.id)}
                    className="p-1.5 text-slate-500 hover:text-red-400 rounded transition-colors cursor-pointer"
                    title="Entfernen"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Adding Custom Learning Content (Dynamic Themenfelder hinzufügen) */}
      <div className="bg-[#1e293b] border border-slate-700 rounded-lg p-5 space-y-4 shadow-md">
        <h3 className="text-sm font-semibold border-b border-slate-700 pb-2 text-slate-350 flex items-center gap-1.5">
          <ListPlus className="w-4 h-4 text-emerald-400" />
          Neues Themenfeld / Modul entwerfen
        </h3>

        <div className="space-y-4">
          <div>
            <label className="block text-[11px] font-semibold text-slate-400 mb-1">Titel des neuen Themenfelds:</label>
            <input
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              className="w-full bg-[#0f172a] border border-slate-700 text-xs p-2.5 rounded focus:ring-1 focus:ring-blue-500 outline-none text-slate-200 font-sans"
              placeholder="z.B. Cloud-Komponenten & Docker Container"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-400 mb-1">Beschreibung / Ziel des Kurses:</label>
            <input
              type="text"
              value={newDesc}
              onChange={(e) => setNewDesc(e.target.value)}
              className="w-full bg-[#0f172a] border border-slate-700 text-xs p-2.5 rounded focus:ring-1 focus:ring-blue-500 outline-none text-slate-200 font-sans"
              placeholder="z.B. Aufbau von Microservices, Kubernetes und Docker Virtualisierung"
            />
          </div>

          {/* Seed a Lesson into the Module */}
          <div className="border border-slate-705 p-4 rounded bg-[#0f172a] space-y-3">
            <span className="text-[10px] uppercase font-bold tracking-wider text-emerald-400 font-mono">Erste Lektion des Kurses</span>

            <div>
              <label className="block text-[11px] font-semibold text-slate-400 mb-1">Lektionstitel:</label>
              <input
                type="text"
                value={newLessonTitle}
                onChange={(e) => setNewLessonTitle(e.target.value)}
                className="w-full bg-[#1e293b] border border-slate-700 text-xs p-2 rounded focus:ring-1 focus:ring-blue-500 outline-none text-slate-200 font-sans"
                placeholder="z.B. Dockerfile Befehle verstehen"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-400 mb-1">Lernstoff (Markdown Fließtext):</label>
              <textarea
                value={newLessonContent}
                onChange={(e) => setNewLessonContent(e.target.value)}
                className="w-full bg-[#1e293b] border border-slate-700 text-xs p-2 rounded h-28 focus:ring-1 focus:ring-blue-500 outline-none text-slate-200 font-sans"
                placeholder="# Dockerfile Grundlagen&#10;Ein Dockerfile startet immer mit FROM...&#10;ADD kopiert Daten, RUN führt Shell-Kommandos aus."
              />
            </div>

            {/* Build MC Exercise inside custom Lesson */}
            <div className="border-t border-slate-700 pt-3 space-y-3">
              <span className="text-[10px] uppercase font-bold tracking-wider text-blue-400 font-mono">Abschluss-Fragemuster (Multiple Choice)</span>

              <div>
                <label className="block text-[10px] font-semibold text-slate-400 mb-0.5">Testfrage für den Schüler:</label>
                <input
                  type="text"
                  value={mcQuestion}
                  onChange={(e) => setMcQuestion(e.target.value)}
                  className="w-full bg-[#1e293b] border border-slate-700 text-xs p-1.5 rounded text-slate-200 font-sans"
                  placeholder="z.B. Welcher Dockerfile Befehl definiert den Startbefehl im Container?"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div>
                  <label className="block text-[9px] text-slate-500 font-semibold mb-0.5">Option 1:</label>
                  <input
                    type="text"
                    value={mcOptions[0]}
                    onChange={(e) => handleOptionChange(0, e.target.value)}
                    className="w-full bg-[#1e293b] border border-slate-700 text-[11px] p-1.5 rounded text-slate-200 font-sans"
                    placeholder="z.B. RUN"
                  />
                </div>
                <div>
                  <label className="block text-[9px] text-slate-555 font-semibold mb-0.5">Option 2:</label>
                  <input
                    type="text"
                    value={mcOptions[1]}
                    onChange={(e) => handleOptionChange(1, e.target.value)}
                    className="w-full bg-[#1e293b] border border-slate-700 text-[11px] p-1.5 rounded text-slate-200 font-sans"
                    placeholder="z.B. CMD"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between pt-1">
                <div>
                  <label className="block text-[10px] text-slate-400 mb-0.5">Richtige Option Index:</label>
                  <select
                    value={mcCorrect}
                    onChange={(e) => setMcCorrect(Number(e.target.value))}
                    className="bg-[#1e293b] border border-slate-700 text-slate-200 text-xs p-1 rounded font-sans"
                  >
                    <option value={0}>Option 1 ist richtig</option>
                    <option value={1}>Option 2 ist richtig</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={handleCreateModule}
            className="w-full py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded text-xs transition-colors cursor-pointer flex items-center justify-center gap-1 shadow"
          >
            <Plus className="w-4 h-4" />
            <span>Themenfeld erstellen</span>
          </button>
        </div>
      </div>
    </div>
  );
}
