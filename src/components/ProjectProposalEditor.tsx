/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { FileText, Save, Clock, AlertTriangle, ShieldCheck, HelpCircle, BadgeInfo, Building, BarChart3, CheckSquare } from "lucide-react";
import { ProjectProposal } from "../types";

interface ProjectProposalEditorProps {
  onSave: (proposal: ProjectProposal) => void;
  savedProposal?: ProjectProposal;
  aiMode: { useOllama: boolean; ollamaUrl: string; selectedModel: string };
}

export function ProjectProposalEditor({ onSave, savedProposal, aiMode }: ProjectProposalEditorProps) {
  const [proposal, setProposal] = useState<ProjectProposal>({
    title: "",
    department: "Systemadministration / IT-Infrastruktur",
    startDate: "2026-09-01",
    endDate: "2026-09-30",
    targetGroup: "Interne Entwickler und Systemadministratoren",
    problemDescription: "",
    projectObjectives: "",
    hardwareRequirements: "",
    documentationOutline: "1. Einleitung\n2. Projektplanung (Ist-Analyse, Soll-Konzept)\n3. Wirtschaftliche Analyse (Make-or-Buy, TCO)\n4. Implementierung und Konfiguration\n5. Testphase und Abnahme\n6. Fazit und Soll/Ist-Vergleich",
    projectPhasen: [
      { phaseName: "Definitions- & Planungsphase (Ist-Analyse, Einholen von Angeboten)", hoursAllocated: 8, description: "Bedarfsanalyse, Ist-Zustand erfassen, Soll-Konzept ausarbeiten, Nutzwertanalyse erstellen." },
      { phaseName: "Entwurf, Konzeptionierung & technische Vorbereitung", hoursAllocated: 4, description: "Konzeptplanung, IP-Planung, Auslandsredundanz und Berechtigungsschema entwerfen." },
      { phaseName: "Realisierung & Implementierung des Zielsystems", hoursAllocated: 14, description: "Installation der Virtualisierungsplattform, Konfiguration des Backups und Deployments." },
      { phaseName: "Testphase, Funktionstests, QS & Soll-Ist-Vergleich", hoursAllocated: 6, description: "QA-Validierung, Desaster-Recovery Test, Ausfallsimulation." },
      { phaseName: "Projektdokumentation (Kundendoku & Projekttagebuch)", hoursAllocated: 8, description: "Verfassen der IHK Dokumentation und des technischen Administrator-Handbuchs." }
    ]
  });

  const [loading, setLoading] = useState(false);
  const [evaluation, setEvaluation] = useState<{
    approved: boolean;
    formelCheck: string;
    totalHours: number;
    techFeasibility: string;
    commercialAspect: string;
    coreStrengths: string;
    improvements: string[];
    suggestedPhases: string;
  } | null>(null);

  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (savedProposal) {
      setProposal(savedProposal);
    }
  }, [savedProposal]);

  const totalHours = proposal.projectPhasen.reduce((sum, p) => sum + Number(p.hoursAllocated), 0);

  const handlePhaseChange = (index: number, key: "phaseName" | "hoursAllocated" | "description", value: any) => {
    const updatedPhases = [...proposal.projectPhasen];
    if (key === "hoursAllocated") {
      updatedPhases[index][key] = isNaN(parseInt(value)) ? 0 : parseInt(value);
    } else {
      updatedPhases[index][key] = value;
    }
    setProposal({ ...proposal, projectPhasen: updatedPhases });
  };

  const handleSaveLocal = () => {
    onSave(proposal);
  };

  const checkWithAI = async () => {
    setLoading(true);
    setErrorMsg("");
    setEvaluation(null);

    try {
      if (aiMode.useOllama) {
        // Query Ollama proxy
        const prompt = `Bewerte diesen IHK-Projektantrag (Fachinformatiker Systemintegration):\nTitel: ${proposal.title}\nIst-Zustand: ${proposal.problemDescription}\nSoll-Zustand: ${proposal.projectObjectives}\nStunden: ${totalHours} (Soll: 40). Antworte als IHK-Prüfer im JSON Format (approved: boolean, formelCheck: string, totalHours: number, techFeasibility: string, commercialAspect: string, coreStrengths: string, improvements: string[], suggestedPhases: string).`;
        const res = await fetch("/api/ollama/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ollamaUrl: aiMode.ollamaUrl,
            model: aiMode.selectedModel,
            prompt: prompt,
            systemPrompt: "Antworte ausschließlich im JSON Format gemäß dem IHK-Prüfschema."
          })
        });

        if (!res.ok) {
          const errData = await res.json();
          throw new Error(errData.error || "Ollama-Fehler");
        }

        const data = await res.json();
        // Parse custom JSON from text
        const cleaned = data.text.substring(data.text.indexOf("{"), data.text.lastIndexOf("}") + 1);
        setEvaluation(JSON.parse(cleaned));
      } else {
        // Query default server-side Gemini endpoint
        const res = await fetch("/api/gemini/evaluate-proposal", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ proposal })
        });

        if (!res.ok) {
          const errData = await res.json();
          throw new Error(errData.details || errData.error || "Gemini-Fehler");
        }

        const data = await res.json();
        setEvaluation(data);
      }
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || "Verbindung zur K.I. fehlgeschlagen. Bitte aktivieren Sie den standardmäßigen Gemini-API Modus in den Einstellungen.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto" id="ihk-editor-grid">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#1e293b] border border-slate-700 rounded-lg p-5 shadow-lg">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-emerald-500/10 rounded text-emerald-400">
            <FileText className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-100">IHK-Projektantrag Planer (Fachinformatiker)</h2>
            <p className="text-xs text-slate-400">Erstelle und prüfe deinen offiziellen IHK und Betriebs-Projektantrag</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {totalHours !== 40 ? (
            <div className="flex items-center gap-1.5 text-xs bg-red-950/60 border border-red-800 text-red-300 py-1.5 px-3 rounded font-mono">
              <AlertTriangle className="w-3.5 h-3.5 animate-pulse" />
              <span>Stunden: {totalHours}/40</span>
            </div>
          ) : (
            <div className="flex items-center gap-1.5 text-xs bg-emerald-950/60 border border-emerald-800 text-emerald-300 py-1.5 px-3 rounded font-mono">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Stunden: 40/40 (IHK Konform)</span>
            </div>
          )}

          <button
            onClick={handleSaveLocal}
            className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-200 py-1.5 px-3.5 rounded flex items-center gap-1 transition-colors cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Entwurf sichern</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Editor Form Columns */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-[#1e293b] border border-slate-700 p-5 rounded-lg space-y-4 shadow-md">
            <h3 className="text-sm font-semibold border-b border-slate-705 pb-2 text-slate-300 flex items-center gap-1.5">
              <Building className="w-4 h-4 text-blue-400" />
              1. Rahmendaten & Thema
            </h3>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">Thema des Projekts (IHK Prüfungs-Titel):</label>
              <input
                type="text"
                className="w-full bg-[#0f172a] border border-slate-700 text-xs p-2.5 rounded focus:ring-1 focus:ring-blue-500 outline-none text-slate-200 font-sans"
                placeholder="z.B. Migration der lokalen Backup-Infrastruktur hin zu einem automatisierten Docker-Bacula System"
                value={proposal.title}
                onChange={(e) => setProposal({ ...proposal, title: e.target.value })}
              />
              <span className="text-[10px] text-slate-400 block mt-1">Echte IHK Titel nennen das primäre Tool und das Zielumfeld.</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Einsatzgebiet / Abteilung:</label>
                <input
                  type="text"
                  className="w-full bg-[#0f172a] border border-slate-700 text-xs p-2.5 rounded text-slate-200 font-sans"
                  value={proposal.department}
                  onChange={(e) => setProposal({ ...proposal, department: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Zielgruppe des Projekts:</label>
                <input
                  type="text"
                  className="w-full bg-[#0f172a] border border-slate-700 text-xs p-2.5 rounded text-slate-200 font-sans"
                  value={proposal.targetGroup}
                  onChange={(e) => setProposal({ ...proposal, targetGroup: e.target.value })}
                />
              </div>
            </div>
          </div>

          <div className="bg-[#1e293b] border border-slate-700 p-5 rounded-lg space-y-4 shadow-md">
            <h3 className="text-sm font-semibold border-b border-slate-705 pb-2 text-slate-300 flex items-center gap-1.5">
              <BarChart3 className="w-4 h-4 text-blue-400" />
              2. Projektbeschreibung (Analyse & Ziele)
            </h3>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">Ist-Zustand (Das Problem):</label>
              <textarea
                className="w-full bg-[#0f172a] border border-slate-700 text-xs p-2.5 rounded h-32 focus:ring-1 focus:ring-blue-500 outline-none text-slate-200 font-sans"
                placeholder="Beschreibe die aktuelle IT-Infrastruktur und die Probleme (z.B. manuelle Backups auf USB, instabile Leitungen, fehlendes VPN, redundante VMs)."
                value={proposal.problemDescription}
                onChange={(e) => setProposal({ ...proposal, problemDescription: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">Soll-Konzept (Die Projektziele):</label>
              <textarea
                className="w-full bg-[#0f172a] border border-slate-700 text-xs p-2.5 rounded h-32 focus:ring-1 focus:ring-blue-500 outline-none text-slate-200 font-sans"
                placeholder="Was ist das genaue Projektziel? Welches Verfahren wird eingeführt? Welche Entscheidungen wie Nutzwertanalysen triffst du?"
                value={proposal.projectObjectives}
                onChange={(e) => setProposal({ ...proposal, projectObjectives: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">Hardware / Software / Systemkomponenten:</label>
              <input
                type="text"
                className="w-full bg-[#0f172a] border border-slate-700 text-xs p-2.5 rounded text-slate-200 font-sans"
                placeholder="z.B. Proxmox VE, Ubuntu LTS Server, Bacula Community, Synology NAS"
                value={proposal.hardwareRequirements}
                onChange={(e) => setProposal({ ...proposal, hardwareRequirements: e.target.value })}
              />
            </div>
          </div>

          {/* Time management table */}
          <div className="bg-[#1e293b] border border-slate-700 p-5 rounded-lg space-y-4 shadow-md">
            <h3 className="text-sm font-semibold border-b border-slate-705 pb-2 text-slate-300 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-blue-400" />
                3. Projektphasen (Gesamt: 40h)
              </span>
              <span className={`text-xs font-mono font-bold ${totalHours === 40 ? "text-emerald-400" : "text-red-400"}`}>
                Summe: {totalHours} Std.
              </span>
            </h3>

            <div className="space-y-3.5">
              {proposal.projectPhasen.map((phase, idx) => (
                <div key={idx} className="bg-[#0f172a] p-3 rounded border border-slate-700 grid grid-cols-1 sm:grid-cols-12 gap-3.5 shadow-inner">
                  <div className="sm:col-span-9 space-y-2">
                    <input
                      type="text"
                      className="w-full bg-[#1e293b] border border-slate-700 text-xs p-1.5 rounded text-slate-200 font-sans font-semibold"
                      value={phase.phaseName}
                      onChange={(e) => handlePhaseChange(idx, "phaseName", e.target.value)}
                    />
                    <input
                      type="text"
                      className="w-full bg-transparent text-[11px] text-slate-400 italic outline-none border-b border-transparent focus:border-slate-700 pb-0.5"
                      value={phase.description}
                      onChange={(e) => handlePhaseChange(idx, "description", e.target.value)}
                    />
                  </div>
                  <div className="sm:col-span-3">
                    <label className="block sm:hidden text-[10px] text-slate-500 mb-0.5">Stunden:</label>
                    <div className="flex items-center gap-1">
                      <input
                        type="number"
                        className="w-full bg-[#1e293b] border border-slate-700 text-xs p-1.5 rounded text-slate-200 font-mono text-center"
                        value={phase.hoursAllocated}
                        onChange={(e) => handlePhaseChange(idx, "hoursAllocated", e.target.value)}
                      />
                      <span className="text-slate-500 text-xs font-mono">h</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-[11px] text-slate-400 flex items-start gap-1.5 bg-[#0f172a]/60 p-2.5 rounded border border-slate-700 leading-relaxed font-sans">
              <BadgeInfo className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
              <p>
                <strong>IHK Kriterium:</strong> Die Gesamt-Aufteilung der Phasen muss exakt 40 Stunden betragen. Planungsphasen dürfen ca. 20-25% ausmachen, Implementierung 35-40%, QS & Testphase 10-15%, Dokumentation ca. 20% (max. 8-10h).
              </p>
            </div>
          </div>
        </div>
            {/* Action Panel and AI reviewer Stamps */}
        <div className="lg:col-span-1 space-y-4">
          <div className="bg-[#1e293b] border border-slate-700 p-5 rounded-lg text-center space-y-4 shadow-md">
            <h3 className="text-sm font-semibold text-slate-300 font-sans">Projektantrag Gutachter</h3>
            <p className="text-xs text-slate-400 leading-relaxed font-sans">
              Reiche deinen Antrag bei unserem virtuellen IHK-Prüflingstool ein. Die K.I. prüft Aufbau, Komplexität und gibt präzises Feedback.
            </p>

            <button
              onClick={checkWithAI}
              disabled={loading || !proposal.title || !proposal.problemDescription}
              className="w-full py-2.5 px-4 bg-emerald-600 hover:bg-emerald-500 disabled:bg-[#0f172a] text-white font-bold rounded text-xs transition-colors shadow-lg cursor-pointer flex items-center justify-center gap-1.5"
            >
              {loading ? (
                <>
                  <Clock className="w-4 h-4 animate-spin" />
                  <span>K.I. prüft Antrag...</span>
                </>
              ) : (
                <>
                  <CheckSquare className="w-4 h-4" />
                  <span>Antrag zur Vorprüfung senden</span>
                </>
              )}
            </button>
            {!proposal.title || !proposal.problemDescription ? (
              <span className="text-[10px] text-red-400 block mt-1.5 font-sans">Thema und Ist-Zustand müssen ausgefüllt sein.</span>
            ) : null}
          </div>

          {errorMsg && (
            <div className="p-3 bg-red-950/45 border border-red-800 rounded text-red-350 text-xs leading-relaxed font-sans">
              <p className="font-bold">Prüfungsabbruch:</p>
              <p className="text-[11px] text-red-400/90 mt-1">{errorMsg}</p>
            </div>
          )}

          {/* Official looking IHK stamp review box */}
          {evaluation && (
            <div className="bg-[#1e293b] border-2 border-slate-700 rounded-lg overflow-hidden flex flex-col shadow-md">
              <div className="bg-[#0f172a]/80 p-3 border-b border-slate-700 flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-slate-400">PRÜFUNGSERGEBNIS (IHK SIMULATOR)</span>
                <span className="text-[11px] font-semibold text-slate-500 font-mono">CODE-FISI-26</span>
              </div>

              <div className="p-5 space-y-4 flex-1">
                {/* Visual IHK circular Stamp mock */}
                <div className="flex justify-center my-2">
                  {evaluation.approved && totalHours === 40 ? (
                    <div className="border-[3px] border-emerald-500/85 rounded-sm py-1.5 px-5 font-mono text-xs font-black text-emerald-400 uppercase tracking-widest rotate-[-3deg] shadow-lg animate-pulse bg-emerald-950/20">
                      ★ GENEHMIGT ★
                    </div>
                  ) : (
                    <div className="border-[3px] border-amber-500/85 rounded-sm py-1.5 px-5 font-mono text-xs font-black text-amber-400 uppercase tracking-widest rotate-[-3deg] shadow-lg bg-amber-950/20">
                      ⚠ NACHBESSERUNG ERFORDERLICH ⚠
                    </div>
                  )}
                </div>

                <div className="space-y-3 font-mono text-xs text-slate-300">
                  <div className="border-b border-slate-800 pb-1.5">
                    <span className="text-slate-500">Gesamtstunden:</span>
                    <p className={`font-semibold ${evaluation.totalHours === 40 ? "text-emerald-400" : "text-amber-400"}`}>
                      {evaluation.totalHours} Stunden ({evaluation.formelCheck})
                    </p>
                  </div>
                  <div className="border-b border-slate-800 pb-1.5">
                    <span className="text-slate-500">Fachliche Komplexität (FISI):</span>
                    <p className="text-slate-300 mt-0.5 leading-normal">{evaluation.techFeasibility}</p>
                  </div>
                  <div className="border-b border-slate-800 pb-1.5">
                    <span className="text-slate-500">Wirtschaftliche Entscheidungsleistung:</span>
                    <p className="text-slate-350 mt-0.5 leading-normal">{evaluation.commercialAspect}</p>
                  </div>
                  <div className="border-b border-slate-800 pb-1.5">
                    <span className="text-slate-500">Kernstärken des Antrags:</span>
                    <p className="text-emerald-400 mt-0.5 leading-normal">{evaluation.coreStrengths}</p>
                  </div>
                  <div>
                    <span className="text-slate-500 font-sans">Verbesserungsvorschläge:</span>
                    <ul className="list-disc list-inside text-red-300/90 mt-1 space-y-1 font-sans text-xs">
                      {evaluation.improvements.map((imp, idx) => (
                        <li key={idx} className="leading-relaxed">{imp}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {evaluation.suggestedPhases && (
                <div className="bg-[#0f172a] p-4 border-t border-slate-700 text-[11px] text-slate-400 font-mono">
                  <span className="font-semibold text-slate-300 uppercase block mb-1">Empfohlener IHK-Zeitplan:</span>
                  <p className="leading-relaxed whitespace-pre-wrap">{evaluation.suggestedPhases}</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
