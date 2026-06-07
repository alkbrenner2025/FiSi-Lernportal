/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import {
  Network,
  Terminal as TerminalIcon,
  FileText,
  Settings2,
  BookOpen,
  Award,
  Flame,
  Zap,
  RotateCcw,
  CheckCircle,
  HelpCircle,
  FolderLock,
  ChevronRight,
  TrendingUp,
  Undo2,
  BadgeInfo,
  Layers
} from "lucide-react";
import { defaultModules } from "./data/fisiData";
import { LinuxTerminal } from "./components/LinuxTerminal";
import { NetworkTrainer } from "./components/NetworkTrainer";
import { ProjectProposalEditor } from "./components/ProjectProposalEditor";
import { SettingsPanel } from "./components/SettingsPanel";
import { AssistantChat, TopicContext } from "./components/AssistantChat";
import { FlashcardSystem } from "./components/FlashcardSystem";
import { CategoryManager } from "./components/CategoryManager";
import { AudioReader } from "./components/AudioReader";
import { DynamicPractice } from "./components/DynamicPractice";
import { Settings, UserProgress, TopicModule, Lesson, Exercise, ProjectProposal, ExerciseType } from "./types";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  // 1. Core State with LocalStorage loaders
  const [settings, setSettings] = useState<Settings>(() => {
    const saved = localStorage.getItem("fisi_settings");
    if (saved) return JSON.parse(saved);
    return {
      ollamaUrl: "http://localhost:11434",
      selectedOllamaModel: "llama3",
      useOllamaForAI: false,
      availableModels: [],
      userName: "System-Integ-Nutzer"
    };
  });

  const [progress, setProgress] = useState<UserProgress>(() => {
    const saved = localStorage.getItem("fisi_progress");
    if (saved) return JSON.parse(saved);
    return {
      completedLessons: [],
      completedExercises: [],
      xp: 0,
      level: 1,
      streak: 1,
      lastActiveDate: new Date().toISOString().split("T")[0]
    };
  });

  const [customModules, setCustomModules] = useState<TopicModule[]>(() => {
    const saved = localStorage.getItem("fisi_custom_modules");
    if (saved) return JSON.parse(saved);
    return [];
  });

  const [projectProposal, setProjectProposal] = useState<ProjectProposal>(() => {
    const saved = localStorage.getItem("fisi_proposal");
    if (saved) return JSON.parse(saved);
    return {
      title: "Implementierung einer automatisierten Linux-Backupinfrastruktur auf Basis von Bacula",
      department: "Systemadministration und Netzwerk",
      startDate: "2026-09-01",
      endDate: "2026-09-30",
      targetGroup: "Interne Systemadministratoren & Entwickler",
      problemDescription: "Bestehende Backups im Unternehmen werden unregelmäßig und manuell auf externen USB-Platten durchgeführt. Es gibt kein systematisches Desaster-Recovery-konzept, wodurch unvollständige Datenstände und Datenverluste im Ernstfall drohen.",
      projectObjectives: "Aufbau einer zentralen Bacula Backup-Architektur in einer virtualisierten DMZ-Umgebung. Anbindung eines dedizierten NAS-Sicherungsspeichers. Absicherung der Transportdaten über SSL Verschlüsselung. Durchführung einer automatisierten Desaster-Simulations-Rücksicherung zur Validierung.",
      hardwareRequirements: "1x Linux Backup-Director VM (Debian 12), 1x PostgreSQL Database Backend, Synology NAS Backup Storage.",
      documentationOutline: "1. Projektbeschreibung (Ist-Stand, Soll-Konzept)\n2. Wirtschaftliche Analyse (Make-or-Buy, TCO-Kosten)\n3. Technische Konzeption und Netzplanung (Subnetting, Firewalling)\n4. Implementierung & Serviceverwaltung (systemd, Bacula Konfiguration)\n5. Qualitätssicherung (Wiederherstellungstest, RAID-Ausfall)\n6. Projektabschluss & Soll/Ist-Vergleich",
      projectPhasen: [
        { phaseName: "Definitions- & Planungsphase (Ist-Analyse, Einholen von Angeboten)", hoursAllocated: 8, description: "Bedarfsanalyse, Ist-Zustand erfassen, Soll-Konzept ausarbeiten, Nutzwertanalyse erstellen." },
        { phaseName: "Entwurf, Konzeptionierung & technische Vorbereitung", hoursAllocated: 4, description: "Konzeptplanung, IP-Planung, Auslandsredundanz und Berechtigungsschema entwerfen." },
        { phaseName: "Realisierung & Implementierung des Zielsystems", hoursAllocated: 14, description: "Installation der Virtualisierungsplattform, Konfiguration des Backups und Deployments." },
        { phaseName: "Testphase, Funktionstests, QS & Soll-Ist-Vergleich", hoursAllocated: 6, description: "QA-Validierung, Desaster-Recovery Test, Ausfallsimulation." },
        { phaseName: "Projektdokumentation (Kundendoku & Projekttagebuch)", hoursAllocated: 8, description: "Verfassen der IHK Dokumentation und des technischen Administrator-Handbuchs." }
      ]
    };
  });

  const [activeTab, setActiveTab] = useState<"lernthemen" | "linux-console" | "netzwerk-trainer" | "ihk-projekt" | "flashcards" | "settings" | "eigene-kategorien">("lernthemen");
  const [chatFocusContext, setChatFocusContext] = useState<TopicContext | null>(null);

  // Selection states inside Learning topics
  const [selectedModuleId, setSelectedModuleId] = useState<string>("m1-basic-it");
  const [selectedLessonId, setSelectedLessonId] = useState<string>("intro-fisi");
  const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null);

  // Quiz evaluation state
  const [quizSelectedOption, setQuizSelectedOption] = useState<number | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  // Sync state to local storage
  useEffect(() => {
    localStorage.setItem("fisi_settings", JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    localStorage.setItem("fisi_progress", JSON.stringify(progress));
  }, [progress]);

  useEffect(() => {
    localStorage.setItem("fisi_custom_modules", JSON.stringify(customModules));
  }, [customModules]);

  useEffect(() => {
    localStorage.setItem("fisi_proposal", JSON.stringify(projectProposal));
  }, [projectProposal]);

  const allModules = [...defaultModules, ...customModules];

  const currentModule = allModules.find(m => m.id === selectedModuleId) || allModules[0];
  const currentLesson = currentModule?.lessons.find(l => l.id === selectedLessonId) || currentModule?.lessons[0];

  // Helper to add XP
  const awardXP = (xpGained: number) => {
    setProgress((prev) => {
      const newXp = prev.xp + xpGained;
      const threshold = prev.level * 100;
      let newLevel = prev.level;
      if (newXp >= threshold) {
        newLevel += 1;
      }
      return {
        ...prev,
        xp: newXp,
        level: newLevel
      };
    });
  };

  // Multiple Choice Quiz evaluation
  const handleQuizSubmit = (correctIdx: number, xpValue: number, exId: string) => {
    if (quizSelectedOption === null) return;
    setQuizSubmitted(true);

    if (quizSelectedOption === correctIdx) {
      if (!progress.completedExercises.includes(exId)) {
        setProgress((prev) => ({
          ...prev,
          completedExercises: [...prev.completedExercises, exId]
        }));
        awardXP(xpValue);
      }
    }
  };

  // Marks lesson as read/completed
  const completeLesson = (lessonId: string) => {
    if (!progress.completedLessons.includes(lessonId)) {
      setProgress((prev) => ({
        ...prev,
        completedLessons: [...prev.completedLessons, lessonId]
      }));
      awardXP(25); // Bonus XP for full lesson reading
    }
  };

  const handleTerminalSuccess = () => {
    if (selectedExercise && !progress.completedExercises.includes(selectedExercise.id)) {
      setProgress((prev) => ({
        ...prev,
        completedExercises: [...prev.completedExercises, selectedExercise.id]
      }));
      awardXP(selectedExercise.xpReward);
    }
  };

  const handleReset = () => {
    if (window.confirm("Möchtest du all deinen Fortschritt (XP, Level, eigene Module) zurücksetzen?")) {
      const defaultProg: UserProgress = {
        completedLessons: [],
        completedExercises: [],
        xp: 0,
        level: 1,
        streak: 1,
        lastActiveDate: new Date().toISOString().split("T")[0]
      };
      setProgress(defaultProg);
      setCustomModules([]);
      setSelectedModuleId("net-basics");
      setSelectedLessonId("subnetting");
      setSelectedExercise(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#162032] text-slate-100 flex flex-col font-sans selection:bg-blue-500 selection:text-white">
      {/* Top Professional Header Bar */}
      <header className="border-b border-slate-700 bg-[#1e293b] px-4 md:px-6 py-3 md:py-4 flex flex-col sm:flex-row items-center justify-between gap-4 sticky top-0 z-50 shadow-md">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-lg text-white shadow-md shadow-blue-500/10">
            <Network className="w-5 h-5 shrink-0 animate-pulse-slow" />
          </div>
          <div>
            <h1 className="text-base font-bold tracking-tight text-slate-100">FISI Lernportal</h1>
            <p className="text-[10px] text-blue-400 font-semibold font-mono">
              Fachinformatiker Systemintegration (IHK)
            </p>
          </div>
        </div>

        {/* Gamified counters: XP, Streak, Levels */}
        <div className="flex flex-wrap items-center justify-center sm:justify-end gap-3 md:gap-5 w-full sm:w-auto">
          {/* Streak */}
          <div className="flex items-center gap-1.5 px-3 py-1 bg-amber-500/10 border border-amber-500/20 rounded-full text-amber-500 shrink-0 select-none">
            <Flame className="w-4 h-4 fill-amber-500 animate-bounce" />
            <span className="text-xs font-mono font-bold">{progress.streak} Tage Streak</span>
          </div>

          {/* Level Tracker */}
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4 text-emerald-400" />
            <span className="text-xs font-semibold text-slate-300">Level {progress.level}</span>
            <div className="w-24 md:w-36 bg-slate-800 h-2 rounded-full overflow-hidden border border-slate-700">
              <div
                className="bg-emerald-500 h-full rounded-full transition-all duration-500"
                style={{ width: `${Math.min((progress.xp / (progress.level * 100)) * 100, 100)}%` }}
              />
            </div>
            <span className="text-[10px] font-mono text-slate-400 font-semibold">
              {progress.xp}/{progress.level * 100} XP
            </span>
          </div>

          <button
            onClick={handleReset}
            className="text-slate-500 hover:text-red-400 p-1.5 rounded transition-colors text-xs border border-transparent hover:border-slate-700 hover:bg-[#162032] cursor-pointer"
            title="Fortschritt zurücksetzen"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </header>

      {/* Main split dashboard view */}
      <div className="flex-1 flex overflow-hidden">
        {/* Navigation Sidebar */}
        <aside className="w-16 md:w-60 border-r border-slate-700 bg-[#1e293b] flex flex-col justify-between p-3 shrink-0 select-none shadow-lg">
          <div className="space-y-2">
            <button
              onClick={() => {
                setActiveTab("lernthemen");
                setSelectedExercise(null);
              }}
              className={`w-full flex items-center gap-3 p-3.5 md:p-3 rounded-lg text-sm font-semibold transition-all border cursor-pointer ${
                activeTab === "lernthemen"
                  ? "bg-blue-600/20 text-blue-400 border-blue-600/30"
                  : "text-slate-400 border-transparent hover:text-slate-200 hover:bg-[#162032]"
              }`}
            >
              <BookOpen className="w-4.5 h-4.5" />
              <span className="hidden md:inline">Kurse & Lehrmodule</span>
            </button>

            <button
              onClick={() => setActiveTab("linux-console")}
              className={`w-full flex items-center gap-3 p-3.5 md:p-3 rounded-lg text-sm font-semibold transition-all border cursor-pointer ${
                activeTab === "linux-console"
                  ? "bg-blue-600/20 text-blue-400 border-blue-600/30"
                  : "text-slate-400 border-transparent hover:text-slate-200 hover:bg-[#162032]"
              }`}
            >
              <TerminalIcon className="w-4.5 h-4.5" />
              <span className="hidden md:inline">Linux Terminal</span>
            </button>

            <button
              onClick={() => setActiveTab("netzwerk-trainer")}
              className={`w-full flex items-center gap-3 p-3.5 md:p-3 rounded-lg text-sm font-semibold transition-all border cursor-pointer ${
                activeTab === "netzwerk-trainer"
                  ? "bg-blue-600/20 text-blue-400 border-blue-600/30"
                  : "text-slate-400 border-transparent hover:text-slate-200 hover:bg-[#162032]"
              }`}
            >
              <Network className="w-4.5 h-4.5" />
              <span className="hidden md:inline">Netzwerk-Rechner</span>
            </button>

            <button
              onClick={() => setActiveTab("ihk-projekt")}
              className={`w-full flex items-center gap-3 p-3.5 md:p-3 rounded-lg text-sm font-semibold transition-all border cursor-pointer ${
                activeTab === "ihk-projekt"
                  ? "bg-blue-600/20 text-blue-400 border-blue-600/30"
                  : "text-slate-400 border-transparent hover:text-slate-200 hover:bg-[#162032]"
              }`}
            >
              <FileText className="w-4.5 h-4.5" />
              <span className="hidden md:inline">IHK-Projektplaner</span>
            </button>

            <button
              onClick={() => setActiveTab("flashcards")}
              className={`w-full flex items-center gap-3 p-3.5 md:p-3 rounded-lg text-sm font-semibold transition-all border cursor-pointer ${
                activeTab === "flashcards"
                  ? "bg-blue-600/20 text-blue-400 border-blue-600/30"
                  : "text-slate-400 border-transparent hover:text-slate-200 hover:bg-[#162032]"
              }`}
            >
              <Layers className="w-4.5 h-4.5" />
              <span className="hidden md:inline">Karteikarten-Trainer</span>
            </button>

            <button
              onClick={() => setActiveTab("eigene-kategorien")}
              className={`w-full flex items-center gap-3 p-3.5 md:p-3 rounded-lg text-sm font-semibold transition-all border cursor-pointer ${
                activeTab === "eigene-kategorien"
                  ? "bg-blue-600/20 text-blue-400 border-blue-600/30"
                  : "text-slate-400 border-transparent hover:text-slate-200 hover:bg-[#162032]"
              }`}
            >
              <FolderLock className="w-4.5 h-4.5" />
              <span className="hidden md:inline">Eigene Lernfelder</span>
            </button>
          </div>

          <button
            onClick={() => setActiveTab("settings")}
            className={`flex items-center gap-3 p-3.5 md:p-3 rounded-lg text-sm font-semibold transition-all border cursor-pointer ${
              activeTab === "settings"
                ? "bg-blue-600/20 text-blue-400 border-blue-600/30"
                : "text-slate-400 border-transparent hover:text-slate-200 hover:bg-[#162032]"
            }`}
          >
            <Settings2 className="w-4.5 h-4.5" />
            <span className="hidden md:inline">System-Optionen</span>
          </button>
        </aside>

        {/* Interactive Workspace Central */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6 bg-[#162032]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.15 }}
              className="h-full"
            >
              {/* TAB 1: CURRICULUM LESSONS AND MODULES */}
              {activeTab === "lernthemen" && (
                <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 items-start">
                  {/* Left Column: List of courses */}
                  <div className="xl:col-span-1 space-y-4">
                    {/* Welcome Header */}
                    <div className="bg-[#1e293b] border border-slate-700 p-4 rounded-lg shadow-md">
                      <p className="text-[10px] text-blue-400 tracking-wider uppercase font-mono font-bold">Willkommen zurück</p>
                      <h3 className="text-sm font-bold text-slate-100">{settings.userName}</h3>
                      <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                        Dozent empfiehlt: Befasst euch heute intensiv mit Linux Zugriffsrechten!
                      </p>
                    </div>

                    <div className="space-y-2.5">
                      <h4 className="text-[11px] uppercase tracking-widest font-mono text-slate-400 font-bold px-1">Lehrplan Module</h4>
                      {allModules.map((m) => {
                        const isSelected = m.id === selectedModuleId;
                        const completeCount = m.lessons.filter(l => progress.completedLessons.includes(l.id)).length;
                        const progressPercent = m.lessons.length > 0 ? (completeCount / m.lessons.length) * 100 : 0;

                        return (
                          <div
                            key={m.id}
                            onClick={() => {
                              setSelectedModuleId(m.id);
                              setSelectedLessonId(m.lessons[0]?.id || "");
                              setSelectedExercise(null);
                            }}
                            className={`p-3.5 rounded-lg border text-left cursor-pointer transition-all ${
                              isSelected
                                ? "bg-[#1e293b] border-blue-500/50 shadow-md"
                                : "bg-[#1e293b]/50 border-slate-700 hover:bg-[#1e293b] hover:border-slate-600"
                            }`}
                          >
                            <div className="flex items-start justify-between">
                              <h5 className="text-xs font-bold text-slate-200">{m.title}</h5>
                              {m.isCustom && (
                                <span className="text-[8px] bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 py-0.5 px-1.5 rounded font-mono">User</span>
                              )}
                            </div>
                            <p className="text-[10px] text-slate-400 mt-1.5 leading-relaxed truncate">{m.description}</p>

                            <div className="mt-3 flex items-center justify-between gap-2">
                              <div className="flex-1 bg-[#0f172a] h-1.5 rounded-full overflow-hidden">
                                <div className="bg-blue-550 h-full" style={{ width: `${progressPercent}%` }} />
                              </div>
                              <span className="text-[9px] text-slate-500 font-mono font-bold">{Math.round(progressPercent)}%</span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Right Columns: Active Lesson View & Quizzes */}
                  <div className="xl:col-span-3 space-y-5">
                    {currentModule && (
                      <div className="bg-[#1e293b] border border-slate-700 p-4 rounded-lg flex flex-wrap gap-2 shadow">
                        {currentModule.lessons.map((les) => {
                          const isSel = les.id === selectedLessonId;
                          const isDone = progress.completedLessons.includes(les.id);
                          return (
                            <button
                              key={les.id}
                              onClick={() => {
                                setSelectedLessonId(les.id);
                                setSelectedExercise(null);
                              }}
                              className={`text-xs py-1.5 px-3 rounded font-semibold transition-colors cursor-pointer flex items-center gap-1.5 border ${
                                isSel
                                  ? "bg-[#0f172a] border-blue-500/50 text-blue-400"
                                  : "bg-[#1e293b] hover:bg-[#0f172a] border-slate-700 text-slate-300"
                              }`}
                            >
                              {isDone && <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />}
                              <span>{les.title}</span>
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {currentLesson ? (
                      <div className="space-y-6">
                        {/* Markdown Lesson Content */}
                        <div className="bg-[#1e293b] border border-slate-700 rounded-lg p-6 shadow-xl">
                          <span className="text-[10px] uppercase font-bold tracking-wider text-blue-400 font-mono">Fachinformatiker Lehrplan</span>
                          <h2 className="text-xl font-bold text-slate-100 mt-1 mb-4 flex items-center gap-2">
                            {currentLesson.title}
                          </h2>

                          {/* Text-to-Speech Player */}
                          <div className="mb-5">
                            <AudioReader textToRead={currentLesson.contentMarkdown} title={currentLesson.title} />
                          </div>

                          {/* Render study guide */}
                          <div className="prose prose-invert prose-xs max-w-none text-xs text-slate-300 leading-relaxed space-y-4 whitespace-pre-line border-b border-slate-700 pb-5">
                            {currentLesson.contentMarkdown}
                          </div>

                          {!progress.completedLessons.includes(currentLesson.id) ? (
                            <div className="pt-4 flex justify-end">
                              <button
                                onClick={() => completeLesson(currentLesson.id)}
                                className="text-xs bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-1.5 px-4 rounded transition-colors cursor-pointer flex items-center gap-1.5"
                              >
                                <CheckCircle className="w-4 h-4" />
                                <span>Lektion gelesen (+25 XP)</span>
                              </button>
                            </div>
                          ) : (
                            <div className="pt-4 text-xs font-semibold text-emerald-400 flex items-center gap-1.5">
                              <CheckCircle className="w-4 h-4" /> Lektion erfolgreich durchgearbeitet!
                            </div>
                          )}
                        </div>

                        {/* Interactive Chapter Quiz Exercises Section */}
                        {currentLesson.exercises.length > 0 && (
                          <div className="space-y-4">
                            <h4 className="text-[11px] uppercase tracking-widest font-mono text-slate-400 font-bold px-1 flex items-center gap-1.5">
                              <Zap className="w-4 h-4 text-amber-400 animate-pulse" />
                              Interaktives Übungsmodul
                            </h4>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                              {currentLesson.exercises.map((ex) => {
                                const isDone = progress.completedExercises.includes(ex.id);
                                return (
                                  <button
                                    key={ex.id}
                                    onClick={() => {
                                      setSelectedExercise(ex);
                                      setQuizSelectedOption(null);
                                      setQuizSubmitted(false);
                                    }}
                                    className={`p-3 rounded text-left border cursor-pointer transition-colors ${
                                      selectedExercise?.id === ex.id
                                        ? "bg-[#0f172a] border-blue-500 text-blue-400"
                                        : isDone
                                        ? "bg-[#1e293b]/60 border-emerald-800 text-emerald-300"
                                        : "bg-[#1e293b] border-slate-700 text-slate-300 hover:bg-[#1e293b]/70"
                                    }`}
                                  >
                                    <div className="flex items-center justify-between">
                                      <span className="text-[10px] font-mono font-bold capitalize text-slate-400">
                                        Type: {ex.type}
                                      </span>
                                      {isDone && <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />}
                                    </div>
                                    <h5 className="text-xs font-bold mt-1.5 truncate">{ex.title}</h5>
                                    <span className="text-[9px] text-slate-500 font-mono block mt-1">Punkte: {ex.xpReward} XP</span>
                                  </button>
                                );
                              })}
                            </div>

                            {/* Live Exercise Area */}
                            {selectedExercise && (
                              <div className="bg-[#1e293b] border border-slate-700 rounded-lg p-5 mt-4 shadow-lg">
                                <h3 className="text-sm font-bold text-slate-100 flex items-center gap-1.5 border-b border-slate-755 pb-2 mb-4">
                                  <span>Aktive Übung: </span>
                                  <span className="text-blue-400 font-mono text-xs">{selectedExercise.title}</span>
                                </h3>

                                {/* MULTIPLE CHOICE Exercise UI */}
                                {selectedExercise.type === ExerciseType.MULTIPLE_CHOICE && selectedExercise.multipleChoice && (
                                  <div className="space-y-4">
                                    <p className="text-xs text-slate-200 font-semibold">{selectedExercise.multipleChoice.question}</p>
                                    <div className="space-y-2">
                                      {selectedExercise.multipleChoice.options.map((opt, oIdx) => {
                                        const isSel = quizSelectedOption === oIdx;
                                        return (
                                          <button
                                            key={oIdx}
                                            onClick={() => {
                                              if (!quizSubmitted) setQuizSelectedOption(oIdx);
                                            }}
                                            className={`w-full text-left text-xs p-2.5 rounded border transition-colors cursor-pointer ${
                                              isSel
                                                ? "bg-slate-800 border-blue-500 text-blue-200"
                                                : "bg-[#0f172a] border-slate-700 hover:bg-[#1e293b] text-slate-300"
                                            }`}
                                          >
                                            {oIdx + 1}. {opt}
                                          </button>
                                        );
                                      })}
                                    </div>

                                    {!quizSubmitted ? (
                                      <div className="flex justify-end pt-2">
                                        <button
                                          onClick={() =>
                                            handleQuizSubmit(
                                              selectedExercise.multipleChoice!.correctAnswerIndex,
                                              selectedExercise.xpReward,
                                              selectedExercise.id
                                            )
                                          }
                                          disabled={quizSelectedOption === null}
                                          className="text-xs bg-blue-600 hover:bg-blue-500 disabled:bg-slate-850 text-white font-bold py-1.5 px-4.5 rounded transition-all cursor-pointer"
                                        >
                                          Antwort abgeben
                                        </button>
                                      </div>
                                    ) : (
                                      <div className="p-4 bg-[#0f172a] border border-slate-700 rounded-lg text-xs space-y-2">
                                        {quizSelectedOption === selectedExercise.multipleChoice.correctAnswerIndex ? (
                                          <p className="text-emerald-400 font-bold">Richtig! (+15 XP)</p>
                                        ) : (
                                          <p className="text-amber-500 font-bold">Nicht ganz korrekt.</p>
                                        )}
                                        <p className="text-slate-400 leading-relaxed text-[11px]">
                                          <strong>Erklärung:</strong> {selectedExercise.multipleChoice.explanation}
                                        </p>
                                        <button
                                          onClick={() => {
                                            setQuizSelectedOption(null);
                                            setQuizSubmitted(false);
                                          }}
                                          className="text-[10px] bg-slate-800 hover:bg-slate-700 text-slate-300 py-1 px-2.5 rounded transition-colors mt-2 cursor-pointer"
                                        >
                                          Nochmal versuchen
                                        </button>
                                      </div>
                                    )}
                                  </div>
                                )}

                                {/* LINUX TERMINAL Exercise UI */}
                                {selectedExercise.type === ExerciseType.LINUX_TERMINAL && selectedExercise.terminal && (
                                  <div className="space-y-4">
                                    <div className="p-3.5 bg-[#0f172a] rounded border border-slate-700 text-xs text-slate-300 space-y-2">
                                      <p className="font-semibold text-slate-200">Zielsetzung:</p>
                                      <p>{selectedExercise.terminal.description}</p>
                                      <p className="text-[11px] text-slate-500 leading-normal italic">
                                        Hinweis: {selectedExercise.terminal.helpText}
                                      </p>
                                    </div>

                                    <LinuxTerminal
                                      challenge={selectedExercise.terminal}
                                      onSuccess={handleTerminalSuccess}
                                    />
                                  </div>
                                )}

                                {/* SUBNETTING ACTIVE TRANSITION */}
                                {selectedExercise.type === ExerciseType.NETWORK_SUBNETTING && (
                                  <div className="space-y-4">
                                    <p className="text-xs text-slate-300">
                                      Navigiere in den Reiter **"Netzwerk-Rechner"** in der Hauptleiste, um dein Subnetting-Wissen im unbegrenzten Generator-Szenario zu prüfen und unbegrenzt Punkte zu sammeln!
                                    </p>
                                    <button
                                      onClick={() => setActiveTab("netzwerk-trainer")}
                                      className="text-xs bg-blue-600 hover:bg-blue-500 text-white font-bold py-1.5 px-3.5 rounded cursor-pointer"
                                    >
                                      Zum Netzwerk-Rechner wechseln
                                    </button>
                                  </div>
                                )}
                              </div>
                            )}
                          </div>
                        )}

                        {/* Unbegrenztes Training & KI-Prüfstand */}
                        <DynamicPractice lesson={currentLesson} settings={settings} />
                      </div>
                    ) : (
                      <div className="text-center bg-[#1e293b] border border-slate-700 p-8 rounded-lg text-slate-400">
                        Keine Lektionen in diesem Themenfeld verfügbar.
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* TAB 2: GENERAL STANDALONE LINUX SIMULATOR */}
              {activeTab === "linux-console" && (
                <div className="space-y-5 max-w-5xl mx-auto">
                  <div className="bg-[#1e293b] border border-slate-700 p-5 rounded-lg shadow">
                    <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
                      <TerminalIcon className="text-emerald-400 w-5 h-5 shrink-0" />
                      Freie Linux-Konsolen-Entwicklungsumgebung / Sandbox
                    </h2>
                    <p className="text-xs text-slate-400 mt-1 font-sans">
                      Hier kannst du deine Systemverwaltungsfähigkeiten frei testen. Alle Befehle und ein virtuelles Dateisystem stehen dir direkt im Browser zur Verfügung.
                    </p>
                  </div>

                  <LinuxTerminal />
                </div>
              )}

              {/* TAB 3: NETWORK CALCULATORS */}
              {activeTab === "netzwerk-trainer" && (
                <div className="space-y-5">
                  <NetworkTrainer onXPGained={(xp) => awardXP(xp)} />
                </div>
              )}

              {/* TAB 4: IHK PROJECT PLANNING TOOL */}
              {activeTab === "ihk-projekt" && (
                <ProjectProposalEditor
                  onSave={(prop) => {
                    setProjectProposal(prop);
                    alert("Ihr IHK-Projektentwurf wurde sicher in Ihrem Browser gespeichert.");
                  }}
                  savedProposal={projectProposal}
                  aiMode={{
                    useOllama: settings.useOllamaForAI,
                    ollamaUrl: settings.ollamaUrl,
                    selectedModel: settings.selectedOllamaModel
                  }}
                />
              )}

              {/* TAB FLASHCARDS SYSTEM */}
              {activeTab === "flashcards" && (
                <FlashcardSystem onXPAwarded={(xp) => awardXP(xp)} />
              )}

              {/* TAB 5: SETTINGS */}
              {activeTab === "settings" && (
                <SettingsPanel
                  settings={settings}
                  onSaveSettings={(sett) => setSettings(sett)}
                  customModules={customModules}
                  onAddCustomModule={(mod) => setCustomModules([...customModules, mod])}
                  onDeleteCustomModule={(id) => setCustomModules(customModules.filter(m => m.id !== id))}
                />
              )}

              {/* TAB 6: PERSONAL CATEGORY FIELDS MANAGER */}
              {activeTab === "eigene-kategorien" && (
                <CategoryManager
                  customModules={customModules}
                  defaultModules={defaultModules}
                  userProgress={progress}
                  onAddCustomModule={(mod) => setCustomModules([...customModules, mod])}
                  onDeleteCustomModule={(id) => {
                    setCustomModules(customModules.filter((m) => m.id !== id));
                    if (selectedModuleId === id) {
                      setSelectedModuleId("m1-basic-it");
                      setSelectedLessonId("intro-fisi");
                    }
                  }}
                  onSetChatFocus={(focus) => setChatFocusContext(focus)}
                  onNavigateToTopic={(moduleId, lessonId) => {
                    setSelectedModuleId(moduleId);
                    setSelectedLessonId(lessonId);
                    setActiveTab("lernthemen");
                    setSelectedExercise(null);
                  }}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Footer bar */}
      <footer className="border-t border-slate-700 bg-[#1e293b] py-3 text-center text-[10px] text-slate-400 font-semibold font-mono select-none">
        FISI Lernportal · Ausbildung & Umschulung Fachinformatiker Systemintegration (IHK) · {new Date().getFullYear()}
      </footer>

      {/* Floating conversational Assistant Coach */}
      <AssistantChat
        activeTopicContext={chatFocusContext}
        onClearTopicContext={() => setChatFocusContext(null)}
        settings={settings}
      />
    </div>
  );
}
