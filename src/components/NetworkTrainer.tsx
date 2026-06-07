/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Network, CheckCircle2, AlertCircle, RefreshCw, Lightbulb, Zap } from "lucide-react";

interface SubnetQuestion {
  ip: string;
  cidr: number;
  mask: string;
  networkAddress: string;
  broadcastAddress: string;
  firstUsable: string;
  lastUsable: string;
  totalHosts: number;
}

export function NetworkTrainer({ onXPGained }: { onXPGained: (xp: number) => void }) {
  const [currentQuestion, setCurrentQuestion] = useState<SubnetQuestion>(generateRandomQuestion());
  const [userAnswers, setUserAnswers] = useState({
    networkAddress: "",
    broadcastAddress: "",
    firstUsable: "",
    lastUsable: "",
    totalHosts: ""
  });
  const [feedback, setFeedback] = useState<{
    submitted: boolean;
    networkAddressCorrect?: boolean;
    broadcastAddressCorrect?: boolean;
    firstUsableCorrect?: boolean;
    lastUsableCorrect?: boolean;
    totalHostsCorrect?: boolean;
    score: number;
  }>({ submitted: false, score: 0 });

  const [showExplanation, setShowExplanation] = useState(false);

  // Generates randomized IHK-style subnet questions
  function generateRandomQuestion(): SubnetQuestion {
    const octet1 = [10, 172, 192][Math.floor(Math.random() * 3)];
    let octet2 = 0;
    if (octet1 === 10) octet2 = Math.floor(Math.random() * 254);
    else if (octet1 === 172) octet2 = 16 + Math.floor(Math.random() * 16);
    else octet2 = 168;

    const octet3 = Math.floor(Math.random() * 254);
    const cidrs = [24, 25, 26, 27, 28, 29, 30];
    const cidr = cidrs[Math.floor(Math.random() * cidrs.length)];

    // Subnet math calculator
    const hostBits = 32 - cidr;
    const blockSize = Math.pow(2, hostBits);
    const totalHosts = blockSize - 2;

    const randomOctet4 = Math.floor(Math.random() * 254);
    const blockIndex = Math.floor(randomOctet4 / blockSize);
    const networkLastOctet = blockIndex * blockSize;
    const broadcastLastOctet = networkLastOctet + blockSize - 1;

    const networkAddress = `${octet1}.${octet2}.${octet3}.${networkLastOctet}`;
    const broadcastAddress = `${octet1}.${octet2}.${octet3}.${broadcastLastOctet}`;
    const firstUsable = `${octet1}.${octet2}.${octet3}.${networkLastOctet + 1}`;
    const lastUsable = `${octet1}.${octet2}.${octet3}.${broadcastLastOctet - 1}`;

    // Subnet Mask Calculation
    let mask = "";
    if (cidr === 24) mask = "255.255.255.0";
    if (cidr === 25) mask = "255.255.255.128";
    if (cidr === 26) mask = "255.255.255.192";
    if (cidr === 27) mask = "255.255.255.224";
    if (cidr === 28) mask = "255.255.255.240";
    if (cidr === 29) mask = "255.255.255.248";
    if (cidr === 30) mask = "255.255.255.252";

    return {
      ip: `${octet1}.${octet2}.${octet3}.${randomOctet4}`,
      cidr,
      mask,
      networkAddress,
      broadcastAddress,
      firstUsable,
      lastUsable,
      totalHosts
    };
  }

  const handleNext = () => {
    setCurrentQuestion(generateRandomQuestion());
    setUserAnswers({
      networkAddress: "",
      broadcastAddress: "",
      firstUsable: "",
      lastUsable: "",
      totalHosts: ""
    });
    setFeedback({ submitted: false, score: 0 });
    setShowExplanation(false);
  };

  const handleCheck = () => {
    const netCorrect = userAnswers.networkAddress.trim() === currentQuestion.networkAddress;
    const broadCorrect = userAnswers.broadcastAddress.trim() === currentQuestion.broadcastAddress;
    const firstCorrect = userAnswers.firstUsable.trim() === currentQuestion.firstUsable;
    const lastCorrect = userAnswers.lastUsable.trim() === currentQuestion.lastUsable;
    const hostsCorrect = parseInt(userAnswers.totalHosts.trim()) === currentQuestion.totalHosts;

    let score = 0;
    if (netCorrect) score += 5;
    if (broadCorrect) score += 5;
    if (firstCorrect) score += 5;
    if (lastCorrect) score += 5;
    if (hostsCorrect) score += 10;

    setFeedback({
      submitted: true,
      networkAddressCorrect: netCorrect,
      broadcastAddressCorrect: broadCorrect,
      firstUsableCorrect: firstCorrect,
      lastUsableCorrect: lastCorrect,
      totalHostsCorrect: hostsCorrect,
      score
    });

    if (score > 0) {
      onXPGained(score);
    }
  };

  return (
    <div className="bg-[#1e293b] border border-slate-700 rounded-lg p-6 max-w-4xl mx-auto shadow-xl" id="net-trainer-section">
      <div className="flex items-center gap-3 border-b border-slate-700 pb-4 mb-5">
        <div className="p-2 bg-blue-500/10 rounded text-blue-400">
          <Network className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-100 font-sans">IPv4 Subnetting & CIDR Trainer</h2>
          <p className="text-xs text-slate-400">Berechne die Adressdaten für IHK-Prüfungsszenarien</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        {/* Scenario IP panel */}
        <div className="md:col-span-1 bg-[#121926] p-5 rounded-lg border border-slate-700 flex flex-col justify-between shadow-inner">
          <div>
            <span className="text-[10px] uppercase font-bold tracking-wider text-blue-400 font-mono">Prüfungsfall IP-Adresse</span>
            <div className="text-2xl font-mono font-bold text-slate-100 mt-1">
              {currentQuestion.ip} <span className="text-emerald-400">/{currentQuestion.cidr}</span>
            </div>
            <p className="text-xs text-slate-400 mt-2.5 leading-relaxed font-sans">
              Analysiere die IP-Adresse und berechne die zugehörigen Netzwerkeigenschaften für dieses Subnetz.
            </p>
          </div>

          <div className="mt-5 pt-4 border-t border-slate-800/60 flex items-center gap-2">
            <span className="text-xs text-slate-500 font-mono">Maske:</span>
            <span className="text-xs text-slate-300 font-mono font-semibold bg-[#1e293b] px-2 py-0.5 rounded border border-slate-700">
              {currentQuestion.mask}
            </span>
          </div>
        </div>

        {/* Inputs panel */}
        <div className="md:col-span-2 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Net ID */}
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1.5">Network-Address (Netz-ID):</label>
              <div className="relative">
                <input
                  type="text"
                  className={`w-full bg-[#121926] border text-sm font-mono p-2 rounded focus:ring-1 focus:ring-blue-500 outline-none ${
                    feedback.submitted
                      ? feedback.networkAddressCorrect
                        ? "border-emerald-600/60 text-emerald-300"
                        : "border-red-600/60 text-red-300"
                      : "border-slate-700 text-slate-200"
                  }`}
                  placeholder="z.B. 192.168.1.0"
                  value={userAnswers.networkAddress}
                  onChange={(e) => setUserAnswers({ ...userAnswers, networkAddress: e.target.value })}
                  disabled={feedback.submitted}
                />
                {feedback.submitted && (
                  <span className="absolute right-2.5 top-2.5">
                    {feedback.networkAddressCorrect ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-red-400" />
                    )}
                  </span>
                )}
              </div>
            </div>

            {/* Broadcast ID */}
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1.5">Broadcast-Address (Rundruf):</label>
              <div className="relative">
                <input
                  type="text"
                  className={`w-full bg-[#121926] border text-sm font-mono p-2 rounded focus:ring-1 focus:ring-blue-500 outline-none ${
                    feedback.submitted
                      ? feedback.broadcastAddressCorrect
                        ? "border-emerald-600/60 text-emerald-300"
                        : "border-red-600/60 text-red-300"
                      : "border-slate-700 text-slate-200"
                  }`}
                  placeholder="z.B. 192.168.1.255"
                  value={userAnswers.broadcastAddress}
                  onChange={(e) => setUserAnswers({ ...userAnswers, broadcastAddress: e.target.value })}
                  disabled={feedback.submitted}
                />
                {feedback.submitted && (
                  <span className="absolute right-2.5 top-2.5">
                    {feedback.broadcastAddressCorrect ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-red-400" />
                    )}
                  </span>
                )}
              </div>
            </div>

            {/* First usable */}
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1.5">Erste nutzbare Host-IP:</label>
              <div className="relative">
                <input
                  type="text"
                  className={`w-full bg-[#121926] border text-sm font-mono p-2 rounded focus:ring-1 focus:ring-blue-500 outline-none ${
                    feedback.submitted
                      ? feedback.firstUsableCorrect
                        ? "border-emerald-600/60 text-emerald-300"
                        : "border-red-600/60 text-red-300"
                      : "border-slate-700 text-slate-200"
                  }`}
                  placeholder="z.B. 192.168.1.1"
                  value={userAnswers.firstUsable}
                  onChange={(e) => setUserAnswers({ ...userAnswers, firstUsable: e.target.value })}
                  disabled={feedback.submitted}
                />
                {feedback.submitted && (
                  <span className="absolute right-2.5 top-2.5">
                    {feedback.firstUsableCorrect ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-red-400" />
                    )}
                  </span>
                )}
              </div>
            </div>

            {/* Last Usable */}
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1.5">Letzte nutzbare Host-IP:</label>
              <div className="relative">
                <input
                  type="text"
                  className={`w-full bg-[#121926] border text-sm font-mono p-2 rounded focus:ring-1 focus:ring-blue-500 outline-none ${
                    feedback.submitted
                      ? feedback.lastUsableCorrect
                        ? "border-emerald-600/60 text-emerald-300"
                        : "border-red-600/60 text-red-300"
                      : "border-slate-700 text-slate-200"
                  }`}
                  placeholder="z.B. 192.168.1.254"
                  value={userAnswers.lastUsable}
                  onChange={(e) => setUserAnswers({ ...userAnswers, lastUsable: e.target.value })}
                  disabled={feedback.submitted}
                />
                {feedback.submitted && (
                  <span className="absolute right-2.5 top-2.5">
                    {feedback.lastUsableCorrect ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-red-400" />
                    )}
                  </span>
                )}
              </div>
            </div>

            {/* Total volume host */}
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-400 mb-1.5">Anzahl nutzbare Hosts (Geräte):</label>
              <div className="relative">
                <input
                  type="text"
                  className={`w-full bg-[#121926] border text-sm font-mono p-2 rounded focus:ring-1 focus:ring-blue-500 outline-none ${
                    feedback.submitted
                      ? feedback.totalHostsCorrect
                        ? "border-emerald-600/60 text-emerald-300"
                        : "border-red-600/60 text-red-300"
                      : "border-slate-700 text-slate-200"
                  }`}
                  placeholder="z.B. 254"
                  value={userAnswers.totalHosts}
                  onChange={(e) => setUserAnswers({ ...userAnswers, totalHosts: e.target.value })}
                  disabled={feedback.submitted}
                />
                {feedback.submitted && (
                  <span className="absolute right-2.5 top-2.5">
                    {feedback.totalHostsCorrect ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-red-400" />
                    )}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {feedback.submitted && (
        <div className={`p-4 rounded-lg mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 ${
          feedback.score === 30 ? "bg-emerald-950/40 border border-emerald-600/30 text-emerald-300" : "bg-blue-950/40 border border-blue-600/30 text-blue-300"
        }`}>
          <div>
            <p className="font-bold text-sm flex items-center gap-2">
              <Zap className="w-4 h-4 text-yellow-500 animate-bounce" />
              Ergebnis: {feedback.score} von 30 Punkten erreicht!
            </p>
            <p className="text-xs text-slate-400 mt-1">
              Erfolgreich abgeschlossen. XP wurden deinem Konto gutgeschrieben.
            </p>
          </div>
          <div className="flex gap-2 shrink-0">
            <button
              onClick={() => setShowExplanation(!showExplanation)}
              className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 py-1.5 px-3 rounded flex items-center gap-1 cursor-pointer transition-colors"
            >
              <Lightbulb className="w-3.5 h-3.5" />
              <span>Erklärung</span>
            </button>
            <button
              onClick={handleNext}
              className="text-xs bg-blue-600 hover:bg-blue-500 text-white py-1.5 px-3.5 rounded flex items-center gap-1 font-semibold cursor-pointer transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Nächster Fall</span>
            </button>
          </div>
        </div>
      )}

      {!feedback.submitted && (
        <div className="flex justify-end gap-3 border-t border-slate-700 pt-4">
          <button
            onClick={() => {
              setUserAnswers({
                networkAddress: currentQuestion.networkAddress,
                broadcastAddress: currentQuestion.broadcastAddress,
                firstUsable: currentQuestion.firstUsable,
                lastUsable: currentQuestion.lastUsable,
                totalHosts: String(currentQuestion.totalHosts)
              });
            }}
            className="text-xs border border-slate-705 text-slate-400 hover:bg-slate-800/50 py-2 px-4 rounded transition-colors cursor-pointer"
          >
            Spicken & Lösen
          </button>
          <button
            onClick={handleCheck}
            className="text-sm bg-blue-600 hover:bg-blue-500 text-white font-semibold py-2 px-5 rounded transition-colors cursor-pointer"
          >
            Überprüfen
          </button>
        </div>
      )}

      {showExplanation && (
        <div className="bg-[#121926] text-slate-350 border border-slate-700 p-5 rounded-lg text-xs leading-relaxed font-mono mt-5 shadow-inner">
          <h4 className="font-sans font-bold text-slate-200 text-sm mb-2.5">Rechenweg Schritt-für-Schritt:</h4>
          <p className="mb-2">1. Das CIDR beträgt <span className="text-emerald-400">/{currentQuestion.cidr}</span>.</p>
          <p className="mb-2">
            2. Hostbits berechnen: $32 - {currentQuestion.cidr} = {32 - currentQuestion.cidr}$ Bits für Endgeräte.
          </p>
          <p className="mb-2">
            3. Blockgröße berechnen: $2^{32 - currentQuestion.cidr} = {Math.pow(2, 32 - currentQuestion.cidr)}$ Subnetzadressen insgesamt.
          </p>
          <p className="mb-2">
            4. Nutzbare Hosts: Blockgröße $- 2 = {currentQuestion.totalHosts}$ IPs (Netzwerk- und Broadcastadresse abgezogen).
          </p>
          <p className="mb-2">
            5. Die Blöcke im letzten Oktett starten bei: 0, {Math.pow(2, 32 - currentQuestion.cidr)}, {Math.pow(2, 32 - currentQuestion.cidr) * 2}, etc.
          </p>
          <p className="font-bold text-slate-200 bg-[#1e293b] border border-slate-700 p-2 rounded mt-3">
            Korrekte Lösung:<br />
            - Netzadresse: {currentQuestion.networkAddress}<br />
            - Erste IP: {currentQuestion.firstUsable}<br />
            - Letzte IP: {currentQuestion.lastUsable}<br />
            - Broadcast: {currentQuestion.broadcastAddress}
          </p>
        </div>
      )}
    </div>
  );
}
