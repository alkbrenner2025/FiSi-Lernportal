import React, { useState, useEffect } from "react";
import { 
  Sparkles, 
  HelpCircle, 
  CheckCircle, 
  ArrowRight, 
  Compass, 
  Terminal, 
  MessageSquare, 
  Cpu, 
  Loader2, 
  BookOpen, 
  ExternalLink,
  ChevronRight,
  Eye,
  RefreshCw,
  Award
} from "lucide-react";
import { Lesson, Settings } from "../types";

interface DynamicPracticeProps {
  lesson: Lesson;
  settings: Settings;
}

// Map of topics or lessons to targeted rich training scenarios and model answers
// This makes the learning database feel incredibly high-quality and directly related to the subject area!
interface HandcraftedScenario {
  type: "diagnostic" | "calculation" | "architecture";
  badge: string;
  title: string;
  problem: string;
  question: string;
  idealAnswer: string;
}

const TOPIC_TEMPLATES: Record<string, HandcraftedScenario[]> = {
  // Networking topics
  "subnetting": [
    {
      type: "calculation",
      badge: "IPv4-Teilung & IP-Berechnung",
      title: "Subnetz-Berechnung für IHK-Kernprojekt",
      problem: "Ein Betrieb erhält den Adressblock '192.168.100.0/24'. Du musst 3 Abteilungen mit folgenden Host-Bedarfen versorgen:\n- Abteilung A: 45 Hosts\n- Abteilung B: 24 Hosts\n- Abteilung C: 12 Hosts\nAufgrund von Sicherheitsrichtlinien müssen die Abteilungen strikt voneinander getrennt werden.",
      question: "Berechne die Netzadressen, Subnetzmasken (im CIDR-Format), erste/letzte nutzbare IP sowie die Broadcast-Adresse für jedes der drei Subnetze unter Anwendung von VLSM (Variable Length Subnet Masking).",
      idealAnswer: "Um VLSM optimal zu nutzen, sortieren wir nach der größten Host-Anzahl:\n\n1. **Abteilung A (45 Hosts):**\n   - Benötigte Adressengröße: 45 Hosts + 2 reserviert (Netz- & Broadcast) = 47. Das nächste Zweierpotenz-Intervall ist 64.\n   - Subnetzmaske: `/26` (255.255.255.192)\n   - Netz-ID: `192.168.100.0/26`\n   - Erste IP: `192.168.100.1`\n   - Letzte IP: `192.168.100.62`\n   - Broadcast: `192.168.100.63`\n\n2. **Abteilung B (24 Hosts):**\n   - Benötigte Adressengröße: 24 + 2 = 26. Das nächste Zweierpotenz-Intervall ist 32.\n   - Subnetzmaske: `/27` (255.255.255.224)\n   - Nächster freier Block startet bei `192.168.100.64`\n   - Netz-ID: `192.168.100.64/27`\n   - Erste IP: `192.168.100.65`\n   - Letzte IP: `192.168.100.94`\n   - Broadcast: `192.168.100.95`\n\n3. **Abteilung C (12 Hosts):**\n   - Benötigte Adressengröße: 12 + 2 = 14. Das nächste Zweierpotenz-Intervall ist 16.\n   - Subnetzmaske: `/28` (255.255.255.240)\n   - Nächster freier Block startet bei `192.168.100.96`\n   - Netz-ID: `192.168.100.96/28`\n   - Erste IP: `192.168.100.97`\n   - Letzte IP: `192.168.100.110`\n   - Broadcast: `192.168.100.111`"
    },
    {
      type: "diagnostic",
      badge: "Szenario & Troubleshooting",
      title: "Kollision an der Standard-Gateway-Schnittstelle",
      problem: "Nach der Implementierung eines neuen Subnetzes meldet die Fertigungsabteilung (Netz: 10.0.10.0/24), dass zwar lokale Drucker erreichbar sind, aber keinerlei Hosts das Firmen-Intranet (172.16.0.0/16) oder das Internet erreichen können. Der designierte Gateway-Router besitzt die Host-Schnittstellen-IP '10.0.10.1'.",
      question: "Welchen systematischen Troubleshooting-Plan (nach dem OSI-Modell) schlägst du vor, um das Problem einzugrenzen? Nenne mindestens 3 konkrete Prüfschritte.",
      idealAnswer: "Ein systematischer Troubleshoot-Plan sieht folgende Schritte vor:\n\n1. **Schritt 1 (Schicht 3 - IP-Zuweisung prüfen):**\n   - Teste auf dem Client mittels `ping 10.0.10.1`, ob das lokale Standard-Gateway überhaupt erreichbar ist. Falls negativ, liegt ein Problem an IP-Konfiguration, VLAN-Tagging oder Switchport vor.\n\n2. **Schritt 2 (Schnittstellen-Verifizierung & Routingtabelle):**\n   - Prüfe die Routingtabelle des betroffenen Clients (`route print` auf Windows oder `ip route` auf Linux). Ist das Standard-Gateway '10.0.10.1' korrekt zugewiesen und besitzt es die höchste Routing-Priorität (Metric)?\n\n3. **Schritt 3 (Schnittstellenprüfung am Router):**\n   - Logge dich auf dem Router ein und prüfe den Status des Interfaces. Ist das Interface im State `UP/UP`? Stimmt die Subnetzmaske mit der des Netzes überein? (`10.0.10.1 255.255.255.0`)? Oftmals blockieren auch unvollständige Access-Control-Listen (ACLs) am Transit-Router den Verkehr."
    }
  ],
  // Linux topics
  "shell": [
    {
      type: "diagnostic",
      badge: "Linux Sysadmin Routine",
      title: "Cronjob File Locked-Out",
      problem: "Ein automatisches Backup-Skript soll jede Nacht um 02:00 Uhr laufen und Logdaten packen. Der Systemdienst-Cronjob wurde über die crontab von root angelegt. Am Morgen ist das Archiv jedoch leer und im System-Journal (`journalctl -u cron`) steht der Fehler: 'tar: permission denied'. Das Skript greift auf die Verzeichnisse der Anwendungs-User unter `/home/appuser/logs` zu.",
      question: "Erkläre, warum der Fehler auftritt und wie chmod/chown bzw. Berechtigungsmasken angepasst werden müssen, damit das Skript sicher ausgeführt werden kann.",
      idealAnswer: "Der Fehler liegt meist daran, dass das Backup-Skript im Kontext des falschen Nutzers abläuft oder die Quellverzeichnisse keine Lese- und Ausführungsrechte für den ausführenden Benutzer freigeben.\n\n**Fehlerursachen & Lösung:**\n1. **Rechtevergabe am Ordner:** Das Verzeichnis `/home/appuser/logs` benötigt mindestens Leserechte für den Backup-Nutzer. Wenn dorthin geschrieben werden soll, auch Schreibrechte. Das wird gelöst über:\n   `chmod 755 /home/appuser/logs` (Eigentümer darf alles, Gruppe/Jeder darf lesen/betreten).\n2. **Dateieigentums-Korrektur:** Falls das Backup-Skript unter dem dedizierten User `backupuser` läuft, fügst du diesen am besten der Benutzergruppe von `appuser` hinzu oder änderst die Gruppenrechte:\n   `chown -R appuser:backupgroup /home/appuser/logs`\n3. **Sicherheits-Best-Practice:** Starte solche Backup-Skripte im System-Cron niemals direkt als 'root', sondern lege einen Dienst-Account (z.B. 'backupdaemon') an, der nur die exakt benötigten Verzeichnisse mittels ACLs (`setfacl`) einlesen darf!"
    }
  ],
  // Active Directory
  "active-directory": [
    {
      type: "architecture",
      badge: "Windows Enterprise AD",
      title: "AGDLP-Prinzip in der Praxis umsetzen",
      problem: "Ein mittelständischer Betrieb mit 150 Mitarbeitern möchte die NTFS-Zugriffsrechte für ein Fileserver-Archiv 'Projektdaten' restrukturieren. Die Teams 'Bauprojektleitung' und 'Controlling' sollen lesenden, das Team 'Technischer Key-Account' zudem schreibenden Zugriff erhalten.",
      question: "Erläuter das AGDLP-Prinzip und wende es konkret auf diese Anforderungen an. Benenne alle zu erstellenden Objekte (User, Gruppen, Berechtigungen).",
      idealAnswer: "Das **AGDLP-Prinzip** steht für: **A**ccounts -> **G**lobal Groups -> **D**omain Local Groups -> **L**ocal Permissions.\n\n**Praktische Umsetzung:**\n1. **Accounts (A):** Die Benutzerkonten (z.B. `Müller`, `Schmidt` etc.) verbleiben an ihren Abteilungsstellen.\n2. **Global Groups (G):** Wir erstellen abteilungsspezifische globale Gruppen zur Benutzerbündelung:\n   - `g_Bauleitung`\n   - `g_Controlling`\n   - `g_KeyAccount`\n3. **Domain Local Groups (DL):** Wir erstellen ressourcenspezifische domänenlokale Gruppen auf dem Fileserver:\n   - `dl_Projektdaten_Read` (Leserecht)\n   - `dl_Projektdaten_Write` (Schreibrecht)\n4. **Permissions (P):** Auf dem NTFS-Ordner 'Projektdaten' berechtigen wir:\n   - `dl_Projektdaten_Read` erhält NTFS-Rechte: *Lesen & Ausführen, Ordnerinhalt auflisten*\n   - `dl_Projektdaten_Write` erhält NTFS-Rechte: *Ändern, Schreiben*\n5. **Verschachtelung:**\n   - Benutzer von `g_Bauleitung` und `g_Controlling` werden Mitglied von `dl_Projektdaten_Read`.\n   - Benutzer von `g_KeyAccount` werden Mitglied von `dl_Projektdaten_Write` und `dl_Projektdaten_Read`."
    }
  ]
};

// Generic fallback scenarios as a fallback to guarantee every lesson has extensive exercises
const FALLBACK_SCENARIOS = [
  {
    type: "diagnostic" as const,
    badge: "IHK-Systemdiagnose",
    title: "Schnittstellen-Fehlersuche & Paket-Analysen",
    problem: "Ein Server im Rack verliert rhythmisch alle 30 Sekunden seine Netzwerkverbindung. Andere Hosts im selben VLAN zeigen keine Ausfälle. Ping-Verbindungen brechen zusammen, bevor sie sich kurzfristig erholen.",
    question: "Welche Protokolle oder Diagnosebefehle setzt du ein, um IP-Konflikte, STP (Spanning Tree Protocol) Schleifen oder fehlerhafte Switchport-Aushandlungen als Ursachen auszuschließen?",
    idealAnswer: "1. **IP-Konflikt-Test:** Überprüfe den ARP-Cache deines Diagnoserechners mit `arp -a`. Ändert sich die MAC-Adresse für die IP des betroffenen Servers rhythmisch? Das deutet auf einen IP-Konflikt hin.\n2. **Switchports checken:** Überprüfe den physischen Port-Status am Switch: `show interfaces status`. Zeigt der Port ein hohes Volumen an 'Input Errors', 'CRC Errors' oder 'Late Collisions' (was auf Duplex-Mismatch hinweist)?\n3. **Switch Spanning Tree Logs:** Schaue in die Logdateien des managed Switches (`show logging`). Suchst du nach Vorfällen wie 'Topology Change Detected' im entsprechenden VLAN? Wenn STP instabil ist, blockiert der Switch Ports zyklisch zum Schutz der Loop-Kollision."
  },
  {
    type: "calculation" as const,
    badge: "Wirtschaftlichkeit & Auslastung",
    title: "TCO & Amortisations-Rechnung",
    problem: "Dein CIO fragt dich nach einem Vergleich für eine neue Datenbank-Architektur: Entweder ein On-Premise Blech-Server (Einmalkauf: 15.000 €, Laufzeit 3 Jahre, Adminaufwand 2 Std. pro Woche zu je 50 €) oder eine Cloud-Instanz (Kosten: 450 € im Monat pauschal). Gas, Strom und Rackfläche On-Premise kosten ca. 100 € pro Monat.",
    question: "Führe eine Wirtschaftlichkeitsrechnung (TCO-Kostenvergleich für 3 Jahre) durch und nenne den Amortisationszeitpunkt des rentableren Systems.",
    idealAnswer: "**TCO-Vergleich über 3 Jahre (36 Monate):**\n\n1. **On-Premise-Variante:**\n   - Anschaffung Hardware: `15.000 €`\n   - Betriebskosten (Strom/Fläche): `100 € * 36 Monate = 3.600 €`\n   - Adminaufwand: `2 Stunden/Woche * 52 Wochen * 3 Jahre = 312 Stunden`.\n   - Personalkosten: `312 * 50 €/Std = 15.600 €`\n   - **Gesamt-TCO On-Premise = 15.000 € + 3.600 € + 15.600 € = 34.200 €**\n\n2. **Cloud-Variante:**\n   - Monatliche Gebühr: `450 €`\n   - 36 Monate Betrieb: `450 € * 36 = 16.200 €`\n   - (Gehen wir von minimalem Adminaufwand aus, ca. 0.5 Std/Woche: `78 Std * 50 € = 3.900 €`)\n   - **Gesamt-TCO Cloud = 16.200 € + 3.900 € = 20.100 €**\n\n**Fazit:**\nDie Cloud-Alternative spart über die 3 Jahre exakt `14.100 €` gegenüber dem On-Premise Blech-Server. Eine Amortisationskurve im klassischen Sinne entfällt, da die Cloud-Variante ab Monat 1 in den Betriebskosten unter dem kumulierten On-Premise-Soll liegt."
  },
  {
    type: "architecture" as const,
    badge: "Enterprise Security & Backup",
    title: "Systemhärtung im Firmennetz (Hardening)",
    problem: "Die Führungsetage hat beschlossen, dass alle Linux- und Windows-Server-Systeme im dezentralen Filialnetzwerk nach strengen CIS-Benchmarks (Center for Internet Security) gehärtet werden müssen.",
    question: "Welche 3 konkreten Hardening-Maßnahmen sollten auf OS-Ebene zwingend implementiert werden, um unautorisierte Zugriffe im Filialnetz zu vermeiden?",
    idealAnswer: "Drei hochwirksame Hardening-Techniken sind:\n\n1. **Deaktivierung ungenutzter Legacy-Dienste & -Protokolle:**\n   - Deinstalliere FTP, Telnet oder SMBv1 auf allen Knoten.\n   - Schließe offene SSH-Ports im Standardbereich (Änderung des default Ports von `22` auf einen hohen Custom-Port, z.B. `52121`, und Deaktivierung des lokalen `root` Logins (`PermitRootLogin no`)).\n\n2. **Zentrales Privilege- & Authentifizierungsmanagement:**\n   - Erzwinge Multi-Faktor-Authentifizierung (MFA) für SSH-Schlüssel und administrative Shells.\n   - Erzwinge restriktive Datei-Berechtigungen (UGO-Modell `0600` bzw. `0700` für sensible Systemdateien wie `/etc/shadow` oder private RSA Keys).\n\n3. **Schutz des Bootloaders (BIOS/UEFI & Grub-Passwort):**\n   - Konfiguriere BIOS/UEFI-Passwörter auf Client-Hardware an den Filialstandorten, um ein Booten von unautorisierten USB-Sticks zu verhindern, und verschlüssele alle Festplatten via LUKS (Linux) oder BitLocker (Windows)."
  }
];

export function DynamicPractice({ lesson, settings }: DynamicPracticeProps) {
  // Navigation tabs for Continuous Study
  const [activeTab, setActiveTab] = useState<"handcrafted" | "ai-socratic">("handcrafted");

  // Local drafted answers state (for handcrafted files)
  const [draftAnswers, setDraftAnswers] = useState<Record<string, string>>({});
  const [revealedSolutions, setRevealedSolutions] = useState<Record<string, boolean>>({});

  // AI Examiner States (Socratic questioning)
  const [aiQuestion, setAiQuestion] = useState<string>("");
  const [userAiResponse, setUserAiResponse] = useState<string>("");
  const [aiEvaluation, setAiEvaluation] = useState<string>("");
  
  const [isAiLoading, setIsAiLoading] = useState<boolean>(false);
  const [aiError, setAiError] = useState<string>("");
  const [conversationHistory, setConversationHistory] = useState<any[]>([]);

  // Find the handcrafted checks
  // Determine lookup key
  const lookupKey = lesson.id.toLowerCase().includes("subnetting") 
    ? "subnetting" 
    : lesson.id.toLowerCase().includes("shell") || lesson.id.toLowerCase().includes("skript")
    ? "shell"
    : lesson.id.toLowerCase().includes("active-directory") || lesson.id.toLowerCase().includes("domain")
    ? "active-directory"
    : "";

  const currentScenarios = TOPIC_TEMPLATES[lookupKey] || FALLBACK_SCENARIOS;

  // Whenever lesson switches, reset all draft states for continuous reading
  useEffect(() => {
    setDraftAnswers({});
    setRevealedSolutions({});
    setAiQuestion("");
    setUserAiResponse("");
    setAiEvaluation("");
    setAiError("");
    setConversationHistory([]);
  }, [lesson.id]);

  // Handle Dynamic AI questioning (Ollama or Gemini)
  const generateNewAiQuestion = async () => {
    setIsAiLoading(true);
    setAiError("");
    setAiEvaluation("");
    setUserAiResponse("");

    const systemPrompt = `Du bist Herr Wagner, ein IHK-Prüfer für die Fachinformatiker Systemintegration (FISI) Ausbildung.
Deine Aufgabe ist es, dem Prüfling eine einzige anspruchsvolle, realistische Prüfungsfrage zum Thema "${lesson.title}" zu stellen.
Die Frage soll sich direkt auf das Fachgebiet "${lesson.title}" beziehen.
Orientiere dich an IHK-Abschlussprüfungen Teil 1 und Teil 2.
Mache die Frage präzise, fordernd und praxisorientiert (z.B. Szenarioanalyse, Protokoll-Fehlersuche, Berechnungen oder Konzeptentwürfe).
Antworte DIREKT mit der Frage. Verwende keine Grußformeln vorab. Halte dich kurz und prägnant (max. 100 Wörter).`;

    const userPrompt = `Fordere mich heraus zum Thema "${lesson.title}". Unser aktueller Lernstoff behandelt:
"${lesson.description}".
Stelle mir eine anspruchsvolle Frage.`;

    try {
      let responseText = "";

      if (settings.useOllamaForAI) {
        // Use local Ollama pipeline
        const res = await fetch("/api/ollama/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ollamaUrl: settings.ollamaUrl,
            model: settings.selectedOllamaModel || "llama3",
            prompt: userPrompt,
            systemPrompt: systemPrompt
          })
        });

        if (!res.ok) {
          throw new Error("Fehler bei der Verbindung mit deinem lokalen Ollama-Server.");
        }

        const data = await res.json();
        responseText = data.text || "Keine Rückmeldung von Ollama erhalten.";
      } else {
        // Use Gemini Proxy
        const res = await fetch("/api/gemini/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            prompt: `${systemPrompt}\n\n${userPrompt}`
          })
        });

        if (!res.ok) {
          throw new Error("Fehler bei der Anfrage an den Gemini-API-Server.");
        }

        const data = await res.json();
        responseText = data.text || "Keine Rückmeldung erhalten.";
      }

      setAiQuestion(responseText.trim());
      setConversationHistory([{ sender: "bot", text: responseText }]);
    } catch (err: any) {
      console.error(err);
      setAiError(err.message || "Unerwarteter Fehler bei der Verbindung.");
    } finally {
      setIsAiLoading(false);
    }
  };

  const evaluateUserResponse = async () => {
    if (!userAiResponse.trim()) return;
    setIsAiLoading(true);
    setAiError("");

    const systemPrompt = `Du bist Herr Wagner, IHK-Prüfer für Fachinformatiker für Systemintegration.
Analysiere die Antwort des Prüflings auf deine Frage: "${aiQuestion}".
Das Fachgebiet ist: "${lesson.title}".

Bewerte die Antwort nach folgenden Kriterien:
1. **Fachliche Korrektheit & Vollständigkeit:** (Fehlen wichtige Keywords oder Fachbegriffe?)
2. **IHK-Punkte:** Vergib eine fiktive Bewertung von 0 bis 100 Punkten (sei realistisch und konstruktiv).
3. **Musterlösung:** Präsentiere eine präzise Musterantwort, die volle Punktzahl erreicht hätte.

Formatiere dein Feedback übersichtlich in Markdown mit klaren Zwischenüberschriften:
- **### 📊 IHK-Bewertung** (mit Punkten und Note)
- **### 📝 Feedback & Fehleranalyse** (was war gut, was fehlt)
- **### 💡 Musterlösung** (die perfekte Prüfungsantwort)

Formuliere im professionellen, sachlichen, aber wohlwollenden IHK-Lehrerstil (Du-Form).`;

    const userPrompt = `Hier ist meine Antwort zur Überprüfung:
"${userAiResponse}"

Bitte bewerte diese und zeige mir, wo ich mich verbessern kann und wie die perfekte Antwort lautet.`;

    const updatedHistory = [
      ...conversationHistory,
      { sender: "user", text: userAiResponse }
    ];

    try {
      let responseText = "";

      if (settings.useOllamaForAI) {
        // Use local Ollama
        const res = await fetch("/api/ollama/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ollamaUrl: settings.ollamaUrl,
            model: settings.selectedOllamaModel || "llama3",
            prompt: userPrompt,
            systemPrompt: systemPrompt
          })
        });

        if (!res.ok) {
          throw new Error("Fehler bei der Bewertung durch dein lokales Ollama-Modell.");
        }

        const data = await res.json();
        responseText = data.text || "Fehler bei der Auswertung.";
      } else {
        // Use Gemini cloud Proxy
        const res = await fetch("/api/gemini/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            history: updatedHistory.map(m => ({ sender: m.sender, text: m.text })),
            systemInstruction: systemPrompt
          })
        });

        if (!res.ok) {
          throw new Error("Fehler bei der Verbindung zum Bewertungsservice.");
        }

        const data = await res.json();
        responseText = data.text || "Auswertung fehlgeschlagen.";
      }

      setAiEvaluation(responseText.trim());
      setConversationHistory([
        ...updatedHistory,
        { sender: "bot", text: responseText }
      ]);
    } catch (err: any) {
      console.error(err);
      setAiError(err.message || "Es trat ein Fehler bei der API-Wertung auf.");
    } finally {
      setIsAiLoading(false);
    }
  };

  return (
    <div className="bg-[#111c2e] border border-slate-700/60 rounded-xl overflow-hidden shadow-2xl mt-8">
      {/* Header section with theme selection and details */}
      <div className="p-5 border-b border-slate-800 bg-[#0c1424] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-gradient-to-tr from-blue-500/10 to-indigo-500/10 rounded-xl text-blue-400 border border-blue-500/20 shrink-0">
            <Compass className="w-5 h-5 text-indigo-400 animate-spin-slow" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-extrabold text-slate-100 uppercase tracking-tight">Wissens-Prüfstand & Training</h3>
              <span className="text-[9px] bg-indigo-500/20 text-indigo-300 font-mono font-bold px-2 py-0.5 rounded-full select-none">Dauerhafter Zugriff</span>
            </div>
            <p className="text-[11px] text-slate-400 leading-tight">
              Kompakte, themenbezogene Selbstprüfungen zur IHK-Vorbereitung – komplett ohne Punktestress.
            </p>
          </div>
        </div>

        {/* Tabs for choosing study style */}
        <div className="flex bg-[#162238] p-1 rounded-lg border border-slate-700/80 w-max self-start md:self-auto select-none">
          <button
            onClick={() => setActiveTab("handcrafted")}
            className={`px-3 py-1.5 rounded-md text-[11px] font-bold cursor-pointer transition-all flex items-center gap-1.5 ${
              activeTab === "handcrafted"
                ? "bg-slate-800 text-blue-400 shadow-sm"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Praxis-Checks</span>
          </button>
          <button
            onClick={() => setActiveTab("ai-socratic")}
            className={`px-3 py-1.5 rounded-md text-[11px] font-bold cursor-pointer transition-all flex items-center gap-1.5 ${
              activeTab === "ai-socratic"
                ? "bg-slate-800 text-amber-400 shadow-sm animate-pulse"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>KI-Trainer ({settings.useOllamaForAI ? "Ollama" : "Gemini"})</span>
          </button>
        </div>
      </div>

      <div className="p-6">
        {/* TAB 1: Handcrafted detailed scenarios always available for testing */}
        {activeTab === "handcrafted" && (
          <div className="space-y-6">
            <div className="bg-[#1e293b]/40 border border-slate-800 p-4 rounded-lg text-xs leading-relaxed text-slate-300 flex items-start gap-2.5">
              <HelpCircle className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
              <div>
                Hier findest du für das Lernfeld <strong className="text-slate-200">"{lesson.title}"</strong> spezialisierte Abschlussprüfungs-Szenarien. Jede Aufgabe deckt typische Fehlerbilder (Troubleshooting), Rechenwege oder planerische Aspekte ab. Schreibe deine Lösung stichpunktartig auf und prüfe dich selbst!
              </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              {currentScenarios.map((sc, index) => {
                const key = `sc-${lesson.id}-${index}`;
                const draft = draftAnswers[key] || "";
                const isRevealed = revealedSolutions[key] || false;

                return (
                  <div 
                    key={index} 
                    id={`handcrafted-sc-${index}`}
                    className="bg-[#152033] border border-slate-800/80 rounded-xl p-5 space-y-4 hover:border-slate-700/60 transition-colors shadow-lg flex flex-col justify-between"
                  >
                    <div className="space-y-3">
                      {/* Scenario Badge Header */}
                      <div className="flex items-center justify-between">
                        <span className={`text-[9px] font-mono font-bold tracking-wider px-2 py-0.5 rounded uppercase ${
                          sc.type === "diagnostic" 
                            ? "bg-rose-500/10 text-rose-400 border border-rose-500/20" 
                            : sc.type === "calculation"
                            ? "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                            : "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20"
                        }`}>
                          {sc.badge}
                        </span>
                        <span className="text-[10px] text-slate-500 font-bold uppercase font-mono">
                          Aufgabe {index + 1} von {currentScenarios.length}
                        </span>
                      </div>

                      {/* Scenario Content */}
                      <div className="space-y-1.5">
                        <h4 className="text-xs font-bold text-slate-100 flex items-center gap-1.5">
                          <Terminal className="w-3.5 h-3.5 text-slate-400" />
                          <span>{sc.title}</span>
                        </h4>
                        <div className="text-[11px] text-slate-400 leading-relaxed bg-[#0f172a]/60 border border-slate-900 p-3 rounded-lg whitespace-pre-wrap">
                          {sc.problem}
                        </div>
                      </div>

                      {/* Question to solve */}
                      <div className="space-y-1">
                        <p className="text-[11px] font-extrabold text-blue-300 font-mono tracking-tight flex items-center gap-1">
                          <ChevronRight className="w-3.5 h-3.5 text-blue-400" />
                          <span>Prüfungsfrage:</span>
                        </p>
                        <p className="text-xs text-slate-200 leading-relaxed font-medium font-sans">
                          {sc.question}
                        </p>
                      </div>

                      {/* User response scratchpad */}
                      <div className="space-y-1.5 pt-2">
                        <label className="text-[10px] text-slate-400 font-mono uppercase font-bold tracking-wider block">
                          Deine Lösungsstichpunkte (Selbsteinschätzung):
                        </label>
                        <textarea
                          value={draft}
                          onChange={(e) => setDraftAnswers({ ...draftAnswers, [key]: e.target.value })}
                          placeholder="Trage hier deine Antwort ein, um sie mit der Musterlösung zu vergleichen..."
                          className="w-full h-24 bg-[#0a111e] border border-slate-800 rounded-lg p-2.5 text-xs text-slate-300 placeholder-slate-600 focus:outline-none focus:border-blue-500 font-sans resize-none"
                        />
                      </div>
                    </div>

                    {/* Footer solution reveal controls */}
                    <div className="pt-4 border-t border-slate-800/40 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[9px] text-slate-500 font-mono">Dauerhafte Wissensdatenbank</span>
                        <button
                          type="button"
                          onClick={() => setRevealedSolutions({ ...revealedSolutions, [key]: !isRevealed })}
                          className="bg-slate-800 hover:bg-slate-750 text-slate-200 text-[10px] font-bold py-1.5 px-3 rounded-md transition-colors cursor-pointer flex items-center gap-1 select-none"
                        >
                          <Eye className="w-3 h-3 text-slate-400" />
                          <span>{isRevealed ? "Lösung verbergen" : "IHK-Musterlösung anzeigen"}</span>
                        </button>
                      </div>

                      {/* Revealed ideal answer */}
                      {isRevealed && (
                        <div className="p-4 bg-emerald-950/20 border border-emerald-900/30 rounded-xl space-y-2 animate-fade-in">
                          <p className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider font-mono flex items-center gap-1">
                            <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                            <span>Offizielle IHK-Bewertungskatalogs-Musterlösung:</span>
                          </p>
                          <p className="text-xs text-slate-300 leading-relaxed font-sans whitespace-pre-wrap">
                            {sc.idealAnswer}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 2: Socratic AI-powered examiner asking limitless questions */}
        {activeTab === "ai-socratic" && (
          <div className="space-y-6">
            <div className="bg-[#1e293b]/40 border border-slate-800 p-4 rounded-lg text-xs leading-relaxed text-slate-300 flex items-start gap-2.5">
              <Sparkles className="w-4 h-4 text-amber-400 shrink-0 mt-0.5 animate-pulse" />
              <div>
                <span className="font-bold text-amber-400">KI-Sprechstunde mit Herrn Wagner:</span> In diesem Modus simuliert die KI ein Fachprüfungsgespräch auf Basis der aktuellen Lektion. Gib deine Antwort frei ein. Herr Wagner bewertet deine Fachkompetenz und gibt dir konstruktives Feedback!
              </div>
            </div>

            {settings.useOllamaForAI && (
              <div className="bg-blue-950/10 border border-blue-900/30 p-2.5 rounded-lg text-[10px] text-blue-400 font-mono">
                ℹ️ <strong>Verbindung:</strong> Nutzt dein lokales Ollama unter <strong className="underline">{settings.ollamaUrl}</strong> mit Modell <strong>{settings.selectedOllamaModel || "llama3"}</strong>.
              </div>
            )}

            {/* Prompt launcher if first time */}
            {!aiQuestion && !isAiLoading && (
              <div className="text-center py-8 bg-[#0f172a]/40 border border-slate-800/80 rounded-xl max-w-xl mx-auto space-y-4">
                <div className="w-12 h-12 bg-amber-500/10 rounded-full flex items-center justify-center mx-auto text-amber-400">
                  <Cpu className="w-6 h-6 animate-pulse" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-xs font-bold text-slate-100">Bereit für die mündliche Prüfungssimulation?</h4>
                  <p className="text-[10px] text-slate-400 leading-relaxed max-w-sm mx-auto">
                    Klicke unten, um ein maßgeschneidertes IHK-Szenario zu generieren. Du kannst beliebig oft trainieren.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={generateNewAiQuestion}
                  className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs py-2 px-5 rounded-lg transition-all active:scale-95 cursor-pointer shadow"
                >
                  Frage generieren lassen
                </button>
              </div>
            )}

            {/* Loader indicator */}
            {isAiLoading && !aiEvaluation && (
              <div className="text-center py-12 bg-[#000000]/10 border border-slate-800 rounded-xl max-w-xl mx-auto space-y-3">
                <Loader2 className="w-7 h-7 text-amber-400 animate-spin mx-auto" />
                <p className="text-[10px] uppercase font-mono tracking-widest text-slate-400">
                  Herr Wagner formuliert die Aufgabe...
                </p>
              </div>
            )}

            {/* Display error if failed */}
            {aiError && (
              <div className="p-3 bg-red-950/20 border border-red-900/40 text-red-300 font-mono text-[10px] rounded-lg max-w-xl mx-auto">
                ⚠️ <strong>Fehler:</strong> {aiError}
                <button
                  type="button"
                  onClick={generateNewAiQuestion}
                  className="block text-blue-400 hover:underline font-sans font-bold text-[10px] mt-2 cursor-pointer"
                >
                  Erneut versuchen
                </button>
              </div>
            )}

            {/* Live Question Desk */}
            {aiQuestion && (
              <div className="space-y-5">
                {/* Topic Question bubble */}
                <div className="bg-[#1a2336] border border-amber-500/10 rounded-xl p-5 space-y-3 max-w-3xl border-l-4 border-l-amber-500">
                  <div className="flex items-center gap-1.5 text-amber-400 font-mono text-[9px] font-bold uppercase tracking-wider">
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Herr Wagner prüft dich:</span>
                  </div>
                  <p className="text-xs font-bold text-slate-100 leading-relaxed font-sans italic">
                    "{aiQuestion}"
                  </p>
                </div>

                {/* Response interface */}
                {!aiEvaluation ? (
                  <div className="space-y-3">
                    <label className="text-[10px] text-slate-400 font-mono uppercase font-bold tracking-wider block">
                      Deine mündliche oder schriftliche Antwort (Deutsch):
                    </label>
                    <textarea
                      value={userAiResponse}
                      onChange={(e) => setUserAiResponse(e.target.value)}
                      placeholder="Erkläre das Verfahren, zeichne den Ablauf stichpunktartig auf oder nenne die IHK-Struktur..."
                      disabled={isAiLoading}
                      className="w-full h-32 bg-[#090f1b] border border-slate-755 rounded-xl p-3.5 text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-amber-500 font-sans resize-none"
                    />

                    <div className="flex justify-between items-center pt-2">
                      <button
                        type="button"
                        onClick={generateNewAiQuestion}
                        className="text-[10px] text-slate-400 hover:text-slate-200 font-bold flex items-center gap-1 cursor-pointer"
                      >
                        <RefreshCw className="w-3 h-3" />
                        <span>Andere Frage stellen</span>
                      </button>

                      <button
                        type="button"
                        onClick={evaluateUserResponse}
                        disabled={isAiLoading || !userAiResponse.trim()}
                        className="bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-800 disabled:text-slate-500 text-white font-bold text-xs py-2 px-5 rounded-lg transition-all cursor-pointer flex items-center gap-1.5 select-none"
                      >
                        {isAiLoading ? (
                          <>
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            <span>Prüfung läuft...</span>
                          </>
                        ) : (
                          <>
                            <CheckCircle className="w-3.5 h-3.5" />
                            <span>Antwort bewerten lassen</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                ) : (
                  // Display rich AI feedback evaluation
                  <div className="space-y-5 animate-fade-in">
                    {/* User's response transcript */}
                    <div className="bg-[#0f172a]/60 border border-slate-800 p-3.5 rounded-lg text-xs space-y-1">
                      <p className="text-[9px] text-slate-500 font-mono font-bold uppercase tracking-wider">Deine abgegebene Antwort:</p>
                      <p className="text-slate-300 italic">"{userAiResponse}"</p>
                    </div>

                    {/* AI Coach verdict body */}
                    <div className="bg-[#111e2f] border border-emerald-500/20 rounded-xl p-5 space-y-4">
                      <div className="flex items-center gap-1.5 text-emerald-400 font-mono text-[9px] font-bold uppercase tracking-wider">
                        <Award className="w-4 h-4 text-emerald-400" />
                        <span>IHK-Prüfungsergebnis & Dozentengutachten:</span>
                      </div>
                      
                      <div className="prose prose-invert prose-xs text-xs text-slate-300 space-y-3 leading-relaxed whitespace-pre-wrap">
                        {aiEvaluation}
                      </div>

                      {/* Continue controls */}
                      <div className="pt-4 border-t border-slate-800/80 flex justify-end">
                        <button
                          type="button"
                          onClick={generateNewAiQuestion}
                          className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs py-2 px-5 rounded-lg transition-all active:scale-95 cursor-pointer flex items-center gap-1 select-none"
                        >
                          <span>Nächste Frage stellen lassen</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
