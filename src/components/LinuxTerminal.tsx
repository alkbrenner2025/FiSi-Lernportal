/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { Terminal, Lightbulb, Play, RefreshCw, Folder, File, HelpCircle, CheckCircle2 } from "lucide-react";
import { TerminalChallenge } from "../types";

interface LinuxTerminalProps {
  challenge?: TerminalChallenge;
  onSuccess?: () => void;
}

interface CommandHistoryItem {
  command: string;
  output: string;
  dir: string;
}

export function LinuxTerminal({ challenge, onSuccess }: LinuxTerminalProps) {
  const [fs, setFs] = useState<Record<string, string>>({
    "/home/administrator/readme.txt": "Willkommen bei der Linux-Serveradministration!",
    "/etc/apache2/apache2.conf": "# Apache Server Konfiguration",
    "/var/log/syslog": "Jun  7 09:12:30 localhost systemd[1]: Activated apache2 service."
  });

  const [cwd, setCwd] = useState("/home/administrator");
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<CommandHistoryItem[]>([
    {
      command: "welcome",
      output: "FISI Terminal Simulator v2.4.0\nTippe 'help' für eine Liste der verfügbaren Befehle.",
      dir: "/home/administrator"
    }
  ]);

  const [completed, setCompleted] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  // Initialize custom files if challenge loads
  useEffect(() => {
    if (challenge) {
      const initial = { ...challenge.initialFiles };
      setFs(initial);
      setCwd(challenge.initialDirectory || "/home/administrator");
      setCompleted(false);
      setHistory([
        {
          command: "system-init",
          output: `=== ÜBUNG START: ${challenge.description === "Erstelle ein neues Verzeichnis..." ? "Webverzeichnis anlegen" : "Zugriffsrechte"} ===\nZiel: ${challenge.description}\n\nTippe 'help' für Hinweise.`,
          dir: challenge.initialDirectory || "/home/administrator"
        }
      ]);
    }
  }, [challenge]);

  // Command running history autoscroll
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  // Helper: Get absolute path from relative
  const getAbsPath = (target: string): string => {
    if (target.startsWith("/")) {
      return pathNormalize(target);
    }
    return pathNormalize(`${cwd}/${target}`);
  };

  const pathNormalize = (p: string): string => {
    const parts = p.split("/").filter(Boolean);
    const resolved: string[] = [];
    for (const part of parts) {
      if (part === ".") continue;
      if (part === "..") {
        resolved.pop();
      } else {
        resolved.push(part);
      }
    }
    return "/" + resolved.join("/");
  };

  // Helper: List folders & files in specified path
  const getDirContents = (dirPath: string) => {
    const paths = Object.keys(fs);
    const filesInDir = new Set<string>();
    const subdirs = new Set<string>();

    paths.forEach((p) => {
      if (p.startsWith(dirPath + "/")) {
        const relative = p.slice(dirPath.length + (dirPath === "/" ? 0 : 1));
        const firstPart = relative.split("/")[0];
        if (relative.includes("/")) {
          subdirs.add(firstPart);
        } else {
          filesInDir.add(firstPart);
        }
      }
    });

    return {
      subfolders: Array.from(subdirs),
      filenames: Array.from(filesInDir)
    };
  };

  const executeCommand = (cmdText: string) => {
    const trimmed = cmdText.trim();
    if (!trimmed) return;

    const parts = trimmed.split(/\s+/);
    const command = parts[0];
    const args = parts.slice(1);

    let output = "";
    let newCwd = cwd;
    let updatedFs = { ...fs };

    switch (command) {
      case "help":
        output = `Echte Linux Bash Befehle simuliert:\n  pwd             Aktuelles Verzeichnis anzeigen\n  ls [-la]        Dateien auflisten\n  cd [Pfad]       Verzeichnis wechseln\n  mkdir -p [Name] Ordner anlegen\n  touch [Name]    Leere Datei erstellen\n  echo \"X\" > [F]  Schreiben in Datei (oder >> zum Anhängen)\n  cat [Name]      Dateiinhalt ausgeben\n  rm [-rf] [Name] Löschen von Datei/Ordner\n  chmod [oct] [F] Berechtigungen ändern\n  systemctl [B]   Service steuern (z.B. systemctl start nginx)\n  clear           Historie löschen`;
        break;

      case "clear":
        setHistory([]);
        setInput("");
        return;

      case "pwd":
        output = cwd;
        break;

      case "ls": {
        const pathArg = args.find(a => !a.startsWith("-")) || ".";
        const targetAbs = getAbsPath(pathArg);
        const { subfolders, filenames } = getDirContents(targetAbs);

        if (subfolders.length === 0 && filenames.length === 0) {
          // Check if it is a single file instead of dir
          if (fs[targetAbs] !== undefined) {
            output = targetAbs.split("/").pop() || "";
          } else {
            output = `ls: Zugriff auf '${pathArg}' nicht möglich: Datei oder Verzeichnis nicht gefunden.`;
          }
        } else {
          // Display output
          const showAll = args.some(a => a.startsWith("-") && a.includes("a"));
          const showLong = args.some(a => a.startsWith("-") && a.includes("l"));

          const result: string[] = [];
          if (showAll) {
            result.push(`.  (dir)\n.. (dir)`);
          }
          subfolders.forEach((f) => result.push(`${showLong ? "drwxr-xr-x 2 root root 4096 Jun 7 " : ""}${f}/`));
          filenames.forEach((f) => {
            const hasExec = f.endsWith(".sh");
            const permissions = hasExec ? "-rwxr-xr-x" : "-rw-r--r--";
            result.push(`${showLong ? `${permissions} 1 root root  240 Jun 7 ` : ""}${f}`);
          });
          output = result.join("\n");
        }
        break;
      }

      case "cd": {
        const pathArg = args[0] || "/home/administrator";
        const targetAbs = getAbsPath(pathArg);

        // Check if directory exists (exists if any file starts with directory path/ prefix)
        const exists = Object.keys(fs).some(p => p.startsWith(targetAbs === "/" ? "/" : targetAbs + "/")) || targetAbs === "/";
        if (exists) {
          newCwd = targetAbs;
        } else {
          output = `cd: ${pathArg}: Datei oder Verzeichnis nicht gefunden.`;
        }
        break;
      }

      case "mkdir": {
        // Simple mkdir
        const pathArg = args.find(a => !a.startsWith("-"));
        if (!pathArg) {
          output = `mkdir: Fehlender Operand. Erwartet: mkdir [Verzeichnis]`;
        } else {
          const targetAbs = getAbsPath(pathArg);
          // To create a directory in our flat model, we just simulate it.
          // In flat file representation, we can just edit/touch a fake file inside or do nothing.
          // Let's create an empty mock entry for directory itself so cd and ls detect it.
          updatedFs[`${targetAbs}/.keep`] = "";
          output = "";
        }
        break;
      }

      case "touch": {
        const pathArg = args[0];
        if (!pathArg) {
          output = `touch: Fehlende Datei.`;
        } else {
          const targetAbs = getAbsPath(pathArg);
          updatedFs[targetAbs] = updatedFs[targetAbs] || "";
        }
        break;
      }

      case "cat": {
        const pathArg = args[0];
        if (!pathArg) {
          output = `cat: Fehlender Operand.`;
        } else {
          const targetAbs = getAbsPath(pathArg);
          if (fs[targetAbs] !== undefined) {
            output = fs[targetAbs];
          } else {
            output = `cat: ${pathArg}: Datei oder Verzeichnis nicht gefunden.`;
          }
        }
        break;
      }

      case "echo": {
        // e.g. echo "Hallo Welt" > index.html
        const rawLine = args.join(" ");
        const redirectIndex = rawLine.lastIndexOf(">");
        const appendIndex = rawLine.lastIndexOf(">>");

        if (redirectIndex !== -1) {
          const isAppend = appendIndex !== -1 && appendIndex === redirectIndex - 1;
          const writeMark = isAppend ? appendIndex : redirectIndex;
          let contentPart = rawLine.substring(0, writeMark).trim();
          // Remove string quotes if any
          if (contentPart.startsWith('"') && contentPart.endsWith('"')) {
            contentPart = contentPart.slice(1, -1);
          }
          if (contentPart.startsWith("'") && contentPart.endsWith("'")) {
            contentPart = contentPart.slice(1, -1);
          }

          const filePart = rawLine.substring(redirectIndex + 1).trim();
          const targetAbs = getAbsPath(filePart);

          if (isAppend) {
            updatedFs[targetAbs] = (updatedFs[targetAbs] || "") + contentPart + "\n";
          } else {
            updatedFs[targetAbs] = contentPart;
          }
        } else {
          // Just print to terminal
          let content = rawLine;
          if (content.startsWith('"') && content.endsWith('"')) content = content.slice(1, -1);
          output = content;
        }
        break;
      }

      case "rm": {
        const pathArg = args.find(a => !a.startsWith("-"));
        if (!pathArg) {
          output = `rm: Fehlender Operand.`;
        } else {
          const targetAbs = getAbsPath(pathArg);
          const keysToDelete = Object.keys(updatedFs).filter(k => k === targetAbs || k.startsWith(targetAbs + "/"));
          if (keysToDelete.length > 0) {
            keysToDelete.forEach(k => delete updatedFs[k]);
          } else {
            output = `rm: ${pathArg}: Datei oder Verzeichnis nicht gefunden.`;
          }
        }
        break;
      }

      case "chmod": {
        const perms = args[0];
        const file = args[1];
        if (!perms || !file) {
          output = "Argumente fehlen. Syntax: chmod [Oktal] [Datei]";
        } else {
          output = ""; // simulated success. Wait, we can log it
        }
        break;
      }

      case "systemctl": {
        const option = args[0];
        const service = args[1];
        if (!option || !service) {
          output = "Argumente fehlen. Syntax: systemctl [start|stop|restart|enable|status] [Service]";
        } else {
          if (option === "status") {
            output = `● ${service}.service - High Performance Web Server\n   Loaded: loaded (/lib/systemd/system/${service}.service; enabled)\n   Active: active (running) since Sun 2026-06-07 09:15:22 UTC\n   Main PID: 405 (nginx)`;
          } else {
            output = `Synchronizing state of ${service}.service with Systemd... Done.`;
          }
        }
        break;
      }

      default:
        output = `bash: ${command}: Kommando nicht gefunden. Tippe 'help' für Hilfe.`;
    }

    setFs(updatedFs);
    setCwd(newCwd);
    setHistory((prev) => [
      ...prev,
      { command: cmdText, output, dir: cwd }
    ]);

    // Check challenge completion criteria!
    if (challenge && !completed) {
      let isSuccess = true;

      // 1. Check current directory
      if (challenge.expectedState.cwd && newCwd !== challenge.expectedState.cwd) {
        isSuccess = false;
      }

      // 2. Check files created
      if (challenge.expectedState.filesCreated) {
        for (const [filePath, expectedSub] of Object.entries(challenge.expectedState.filesCreated)) {
          const content = updatedFs[filePath];
          if (content === undefined || !content.toLowerCase().includes(expectedSub.toLowerCase())) {
            isSuccess = false;
          }
        }
      }

      // 3. Check regex matching on specific keys
      if (challenge.expectedState.fileContentRegex) {
        for (const [filePath, regexStr] of Object.entries(challenge.expectedState.fileContentRegex)) {
          const content = updatedFs[filePath];
          if (content === undefined || !new RegExp(regexStr).test(content)) {
            isSuccess = false;
          }
        }
      }

      // 4. Check command run substring
      if (challenge.expectedState.commandRun) {
        const cmdSim = challenge.expectedState.commandRun.toLowerCase();
        if (!trimmed.toLowerCase().includes(cmdSim)) {
          isSuccess = false;
        }
      }

      if (isSuccess) {
        setCompleted(true);
        if (onSuccess) {
          onSuccess();
        }
      }
    }

    setInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      executeCommand(input);
    }
  };

  // List of paths for the sidebar visualizer
  const currentFiles = Object.keys(fs).filter(k => !k.endsWith(".keep"));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-4" id="linux-terminal-section">
      {/* File Explorer visualization */}
      <div className="lg:col-span-1 bg-slate-900 border border-slate-700 rounded-lg p-4 font-mono text-sm">
        <div className="flex items-center gap-2 border-b border-slate-700 pb-2 mb-3">
          <Folder className="text-yellow-500 w-4 h-4" />
          <span className="font-semibold text-slate-300">Dateisystem-Explorer</span>
        </div>
        <div className="space-y-1 overflow-y-auto max-h-72">
          {currentFiles.map((f) => {
            const isDir = f.endsWith("/.keep");
            const cleanPath = isDir ? f.replace("/.keep", "") : f;
            return (
              <div key={f} className="flex items-center gap-1.5 text-xs text-slate-400 py-1 hover:bg-slate-800 rounded px-1.5 transition-colors">
                {isDir ? (
                  <Folder className="text-amber-600 w-3.5 h-3.5 shrink-0" />
                ) : (
                  <File className="text-blue-400 w-3.5 h-3.5 shrink-0" />
                )}
                <span className="truncate" title={cleanPath}>{cleanPath}</span>
              </div>
            );
          })}
        </div>

        <div className="mt-4 bg-slate-950 p-2.5 rounded border border-slate-800 text-xs">
          <div className="font-semibold text-slate-300 mb-1">Status:</div>
          <p className="text-slate-400 text-[11px] leading-relaxed">
            Aktuelles Verzeichnis:<br />
            <code className="text-emerald-400">{cwd}</code>
          </p>
          {challenge && (
            <div className="mt-2.5 border-t border-slate-800 pt-2">
              <div className="font-semibold text-slate-300 mb-1">Aktuelles Ziel:</div>
              <p className="text-slate-400 text-[11px] leading-relaxed italic">{challenge.description}</p>
            </div>
          )}
        </div>
      </div>

      {/* Actual interactive shell console */}
      <div className="lg:col-span-3 flex flex-col bg-black border border-slate-700 rounded-lg overflow-hidden h-[450px]">
        {/* Terminal Header */}
        <div className="flex items-center justify-between bg-slate-900 px-4 py-2 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-500"></span>
            <span className="w-3 h-3 rounded-full bg-yellow-500"></span>
            <span className="w-3 h-3 rounded-full bg-green-500"></span>
            <span className="font-mono text-xs text-slate-400 ml-2">Bash Simulator - {cwd}</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                if (challenge) {
                  setFs({ ...challenge.initialFiles });
                  setCwd(challenge.initialDirectory || "/home/administrator");
                  setCompleted(false);
                  setHistory([
                    {
                      command: "reset",
                      output: "Simulator zurückgesetzt.",
                      dir: challenge.initialDirectory || "/home/administrator"
                    }
                  ]);
                } else {
                  setFs({
                    "/home/administrator/readme.txt": "Willkommen bei der Linux-Serveradministration!"
                  });
                  setCwd("/home/administrator");
                  setHistory([{ command: "reset", output: "Simulator zurückgesetzt.", dir: "/home/administrator" }]);
                }
              }}
              className="text-slate-400 hover:text-slate-100 p-1 rounded transition-colors"
              title="Zurücksetzen"
            >
              <RefreshCw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Console logs */}
        <div className="flex-1 p-4 overflow-y-auto font-mono text-sm space-y-3 bg-black text-emerald-400 select-text">
          {history.map((h, i) => (
            <div key={i} className="space-y-1">
              <div className="flex items-start text-slate-300">
                <span className="text-blue-400 shrink-0 select-none">admin@fisi-labs:{h.dir}$ </span>
                <span className="ml-2 font-semibold text-slate-100">{h.command}</span>
              </div>
              {h.output && (
                <div className="text-slate-300 whitespace-pre-wrap pl-4 border-l border-slate-800 py-0.5 text-xs">
                  {h.output}
                </div>
              )}
            </div>
          ))}
          {completed && (
            <div className="border border-emerald-800/40 bg-emerald-950/40 p-3 rounded-lg text-emerald-300 text-xs flex gap-2.5 items-start mt-4 animate-bounce">
              <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-400 mt-0.5" />
              <div>
                <p className="font-bold">Aufgabe Gelöst! (+30 XP)</p>
                <p className="text-emerald-400/85 text-[11px] mt-0.5">{challenge?.successMessage}</p>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Input box */}
        <div className="flex items-center bg-slate-950 border-t border-slate-800 px-4 py-2.5">
          <span className="font-mono text-sm text-blue-400 select-none">admin@fisi-labs:{cwd}$</span>
          <input
            type="text"
            className="flex-1 bg-transparent border-none outline-none font-mono text-sm text-slate-100 ml-2 py-0.5 focus:ring-0 placeholder:text-slate-600"
            placeholder={completed ? "Aufgabe gelöst! Erkunde frei weiter..." : "Tippe einen Linux-Befehl..."}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={false}
            autoFocus
          />
          <button
            onClick={() => executeCommand(input)}
            className="text-slate-400 hover:text-emerald-400 p-1 rounded font-mono text-xs flex items-center gap-1 border border-slate-800"
          >
            <Play className="w-3 h-3" />
            <span>Senden</span>
          </button>
        </div>
      </div>
    </div>
  );
}
