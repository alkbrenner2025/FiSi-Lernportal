/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import {
  FolderLock,
  Plus,
  Trash2,
  Sparkles,
  Cpu,
  Layers,
  MessageSquare,
  HelpCircle,
  CheckCircle2,
  Lightbulb,
  Loader2,
  ArrowRight,
  BookOpen,
  TrendingUp,
  Award
} from "lucide-react";
import { TopicModule, Lesson, ExerciseType, Exercise, UserProgress } from "../types";
import { TopicContext } from "./AssistantChat";

interface CategoryManagerProps {
  customModules: TopicModule[];
  defaultModules: TopicModule[];
  userProgress: UserProgress;
  onAddCustomModule: (module: TopicModule) => void;
  onDeleteCustomModule: (id: string) => void;
  onSetChatFocus: (focus: TopicContext) => void;
  onNavigateToTopic: (moduleId: string, lessonId: string) => void;
}

// 4 High-Quality Default templates ("Allgemeine Vorschläge") that the user can import with single-clicks
const RECOMMENDATIONS = [
  {
    id: "rec-docker",
    title: "Docker & Container-Virtualisierung",
    description: "UnionFS, Dockerfiles, Run-Befehle und Netzwerkschnittstellen im Serverbetrieb.",
    icon: "Cpu",
    lessonTitle: "Docker-Grundlagen & Befehle",
    lessonContent: `### Einführung in Docker & Container-Virtualisierung

Container-Virtualisierung ist aus modernen IT-Infrastrukturen nicht mehr wegzudenken. Im Gegensatz zu klassischen virtuellen Maschinen (VMs) teilen sich Container den Kernel des Host-Betriebssystems. Das macht sie extrem leichtgewichtig und agil.

#### 1. Funktionsweise von Containern
- **Gemeinsamer Kernel:** Während jede VM ein vollständiges Gast-Betriebssystem inklusive Kernel simuliert (Hardware-Virtualisierung), teilen sich Docker-Container den Host-Kernel.
- **Isolierung:** Die Abkapselung der Prozesse erfolgt über Linux-Kernel-Features: **Namespaces** (isolieren Netze, User, Dateisysteme) und **Cgroups** (kontrollieren Ressourcen wie RAM/CPU).
- **Union File System (UnionFS):** Docker nutzt schreibgeschützte Images, die in Schichten (Layers) übereinanderliegen. Ein ausgeführter Container fügt lediglich eine dünne, beschreibbare Schicht (Read-Write Layer) obenauf.

#### 2. Key Docker Befehle
- \`docker build -t mein-image .\` - Baut ein Image aus einem Dockerfile.
- \`docker run -d -p 8080:80 mein-image\` - Startet einen Container im Hintergrund (-d) und mappt Port 80 im Container auf Port 8080 am Host.
- \`docker ps\` - Zeigt alle aktuell aktiven Container an.
- \`docker exec -it <container_id> bash\` - Öffnet eine interaktive Shell im laufenden Container.

---

### Best Practices aus der Praxis
- **Zweistufige Builds (Multi-Stage):** Halte Images so schlank wie möglich, indem Build-Werkzeuge nur in temporären Schichten verwendet werden.
- **Rootless Container:** Führe den Docker-Daemon oder einzelne Container idealerweise ohne root-Rechte aus, um Ausbruchs-Angriffe zu verhindern (Security Hardening).

---

### Häufige Fehlerquellen & IHK-Stolpersteine
- ⚠️ **Persistenz vernachlässigt:** Container-Dateisysteme sind ephemer (flüchtig). Werden Datenbank-Daten im Container gespeichert ohne ein externes **Docker Volume** zu mounten, gehen diese Daten beim Löschen des Containers unwiderruflich verloren.
- ⚠️ **Kombination von CMD und ENTRYPOINT:** Der Standardbefehl eines Images wird durch diese Befehle definiert. Missverständnisse bei der Parameterübergabe führen häufig dazu, dass Container direkt nach dem Start wieder stoppen (Exit Code 0/137).`,
    quizQuestion: "Welcher Linux-Subsystem-Mechanismus ist in Docker dafür verantwortlich, die Ressourcennutzung (z.B. maximale CPU/RAM-Auslastung) von Containern zu begrenzen?",
    quizOptions: [
      "Namespaces",
      "Control Groups (Cgroups)",
      "AppArmor Security Profiles",
      "Bridge Network Layer"
    ],
    quizCorrectIndex: 1,
    quizExplanation: "Control Groups (cgroups) begrenzen und überwachen die Hardwareressourcen von Prozessen. Namespaces hingegen dienen der logischen Isolierung des Dateisystems, Netzes oder der Prozessliste.",
    tutorSystemPrompt: "Du bist Herr Wagner, ein IHK-Dozent für Fachinformatiker. Du bist ein führender Experte im Bereich Container-Virtualisierung und Docker. Beantworte alle Fragen präzise mit Beispielen für Dockerfiles und Container-Kommandos.",
    tutorSuggestedPrompts: [
      "Erkläre mir den Unterschied zwischen COPY und ADD im Dockerfile.",
      "Wie funktioniert Port-Mapping im Detail?",
      "Was ist der Unterschied zwischen Host- und Bridge-Netzwerken?"
    ]
  },
  {
    id: "rec-firewall",
    title: "IT-Sicherheit (SIEM & Firewalls)",
    description: "Aufbau von Packet Filters, Stateful Inspection, DMZ-Strukturen und Log-Überwachung.",
    icon: "FolderLock",
    lessonTitle: "Firewall-Konzepte & Stateful Inspection",
    lessonContent: `### Firewall-Konzepte & Netzsicherheit

Eine Firewall ist das zentrale Werkzeug eines Netzwerkadministrators, um unbefugte Datenströme zu blockieren und Zonen voneinander zu trennen.

#### 1. Firewall-Architekturtypen
- **Paketfilter (Stateless):** Analysiert Datenpakete isoliert auf Schicht 3 und 4 (IP-Adressen, TCP/UDP-Ports). Kennt den Verbindungsstatus nicht. Leicht zu umgehen durch IP-Spoofing.
- **Stateful Packet Inspection (SPI):** Überwacht den Zustand (State) der Verbindung in einer internen Verbindungstabelle. Erkennt, ob ein eintreffendes Paket die Antwort auf ein bereits angefordertes Paket ist und lässt es automatisch passieren.
- **Application Layer Firewall (WAF / Next-Gen):** Inspiziert den tatsächlichen Anwendungs-Payload (Schicht 7), um Attacken wie SQL-Injection oder Cross-Site Scripting direkt im HTTP-Verkehr zu erkennen.

#### 2. Die Demilitarisierte Zone (DMZ)
Eine DMZ ist ein separates, isoliertes Netzwerk, in dem öffentlich zugängliche Server (Webserver, Mailserver) stehen.
- **Zweistufiges Firewall-Modul:** Das Firmennetzwerk ist durch eine interne Firewall von der DMZ abgeschirmt. Das öffentliche Internet ist durch eine externe Firewall von der DMZ getrennt.
- Fällt ein Webserver in der DMZ durch einen Zero-Day-Exploit in Hackerhand, verhindert die interne Firewall ein unkontrolliertes Ausbreiten ins sensible LAN.

---

### Best Practices aus der Praxis
- **Zuerst ALLES sperren (Implicit Deny):** Konfiguriere Firewalls immer so, dass standardmäßig jeglicher Traffic geblockt wird. Nur explizit erlaubte IP-Adressen und Ports werden danach freigegeben.
- **SIEM Anbindung:** Leite Firewall-Logs automatisiert an ein SIEM-System (Security Information and Event Management) weiter, um Angriffe in Echtzeit korrelieren zu können.

---

### Häufige Fehlerquellen & IHK-Stolpersteine
- ⚠️ **Zulassen von Any-Any-Regeln:** Ein häufiger Administrationsfehler ist das temporäre Erlauben von *Any/Any* (Quellport beliebig, Zielport beliebig), um Verbindungsprobleme zu debuggen, gefolgt vom Vergessen, diese Lücke wieder zu schließen.`,
    quizQuestion: "In einer zweistufigen Firewall-Architektur trennt die DMZ das interne Netz vom Internet. Welche Firewall-Regel ist bezüglich Verbindungsaufbauten am wichtigsten?",
    quizOptions: [
      "Das Internet darf uneingeschränkt in das interne Netz zugreifen.",
      "Die DMZ darf niemals selbstständig Verbindungen in das interne Produktivnetz aufbauen.",
      "Das interne Netz darf keine Geräte in der DMZ administrieren.",
      "Alle eingehenden SMTP-Anfragen müssen direkt an das interne Active Directory geleitet werden."
    ],
    quizCorrectIndex: 1,
    quizExplanation: "Aus Sicherheitsgründen darf ein eventuell infizierter Server in der DMZ niemals von sich aus eine Verbindung in das private interne Produktionsnetzwerk initiieren. Erlaubt sind nur Antworten auf vom LAN eintreffende Anfragen.",
    tutorSystemPrompt: "Du bist Herr Wagner, IHK-Prüfungscoach mit dem Spezialgebiet Netzwerksicherheit und SIEM-Architekturen. Erkläre IT-Sicherheitskonzepte verständlich, praxisnah und stichhaltig für IHK-Standardfragen.",
    tutorSuggestedPrompts: [
      "Was ist der Unterschied zwischen IDS (Intrusion Detection) und IPS (Intrusion Prevention)?",
      "Erkläre den Aufbau einer Demilitarisierten Zone (DMZ).",
      "Wie sieht eine sichere Passworteingabe per TLS-Verschlüsselung im Detail aus?"
    ]
  },
  {
    id: "rec-databases",
    title: "Datenbanken-Härtung (SQL Security)",
    description: "Schutz von SQL-Datenbanken vor Denial of Service, Injections und fehlerhafter Rechte-Kanalisierung.",
    icon: "Lightbulb",
    lessonTitle: "SQL Injection & Prepared Statements",
    lessonContent: `### Datenbanken-Härtung & SQL-Sicherheit

Datenbanken sind das Herzstück fast aller Webanwendungen. Sie speichern Benutzerdaten, Geschäftsdaten und Systemkonfigurationen. Daher stehen sie im Fokus von Angreifern.

#### 1. SQL Injection (SQLi)
SQL-Injections treten auf, wenn Benutzereingaben unbereinigt mit SQL-Befehlen verkettet werden. Ein Angreifer kann dadurch eigene SQL-Anweisungen in die Abfrage einschleusen.
- **Beispiel-Szenario:** Eine Benutzersuche generiert folgende Abfrage:
  \`SELECT * FROM users WHERE name = 'USEREINGABE'\`
- Gibt der Angreifer \`admin' OR '1'='1\` ein, lautet die Abfrage:
  \`SELECT * FROM users WHERE name = 'admin' OR '1'='1'\`
- Da \`'1'='1'\` immer wahr ist, liefert die Datenbank alle Benutzerdaten aus.

#### 2. Schutz durch Prepared Statements
Prepared Statements (vorbereitete SQL-Skelette) sind der wichtigste Schutz vor SQLi. Das SQL-Statement wird vorab an die Datenbank gesendet und kompiliert. Benutzereingaben werden nachträglich als reine Datenparameter (Platzhalter \`?\`) übergeben. Die Datenbank interpretiert diese Parameter niemals als SQL-Befehlscode.

---

### Best Practices aus der Praxis
- **Principle of Least Privilege (Minimalprinzip):** Verwende für Webanwendungen niemals den Hauptbenutzer (\`root\` oder \`sa\`). Erstelle stattdessen einen dedizierten Webbenutzer, der beispielsweise nur Schreib- und Leserechte auf genau eine Datenbank besitzt und keine Systemtabellen modifizieren darf.
- **Härtung bei Installation:** Sperre externen Zugriff auf die SQL-Ports (wie 3306 für MySQL, 5432 für PostgreSQL) über Firewalls und erlaube Verbindungen ausschließlich von localhost oder vertrauenswürdigen Webserver-IPs.

---

### Häufige Fehlerquellen & IHK-Stolpersteine
- ⚠️ **Clientseitige Validierung als Sicherheitsfaktor:** Eine Überprüfung im Browser via JavaScript ist ein nettes UI-Feature, bietet aber null Schutz vor Hackerangriffen. Angreifer senden manipulierte REST-Anfragen direkt an den Webserver oder deaktivieren JavaScript im Browser. Die Validierung muss immer serverseitig erfolgen!`,
    quizQuestion: "Warum verhindern Prepared Statements (parametrisierte Abfragen) SQL Injections im Kern?",
    quizOptions: [
      "Weil sie alle Benutzereingaben automatisch verschlüsseln.",
      "Weil sie den API-Port der SQL-Datenbank sperren.",
      "Weil Befehlskorpus und Datenparameter strickt getrennt an den Datenbankserver gesendet und dort separat ausgewertet werden.",
      "Weil sie die Ausführung des Apache-Webservers beschleunigen."
    ],
    quizCorrectIndex: 2,
    quizExplanation: "Bei Prepared Statements schickt der Server die SQL-Schablone an den Datenbank-Parser. Die nachträglich übermittelten Datenparameter werden ausschließlich als Inhaltsdaten behandelt und können die Kompilierungstruktur des SQL-Befehls niemals verändern.",
    tutorSystemPrompt: "Du bist Herr Wagner, Datenbankadministrator und IHK-Sicherheitsprüfer. Du erklärst SQL-Injections, Prepared Statements und Benutzerrechteverteilung sehr didaktisch und forderst die Benutzung von Sicherheitsstandards.",
    tutorSuggestedPrompts: [
      "Zeige mir ein verwundbares PHP-Skript im Vergleich zu einem sicheren mit PDO Prepared Statements.",
      "Was ist der Unterschied zwischen SQL Injection und Cross-Site Scripting (XSS)?",
      "Wie sieht ein Berechtigungskonzept für eine Webdatenbank aus?"
    ]
  },
  {
    id: "rec-cloud",
    title: "Cloud-Modelle & Compliance",
    description: "Unterscheidung von IaaS, PaaS und SaaS sowie vertikale und horizontale Skalierung.",
    icon: "Layers",
    lessonTitle: "Shared Responsibility & Bereitstellungskonzepte",
    lessonContent: `### Cloud-Architekturen & Service-Modelle

Für die IHK-Prüfung ist ein klares Verständnis über die Verteilung von Pflichten zwischen dem Cloud-Kunden und dem Provider (Shared Responsibility) essenziell.

#### 1. Die drei Säulen: IaaS, PaaS, SaaS
- **IaaS (Infrastructure as a Service):** Der Provider liefert nur nackte Infrastruktur.
  - *Beispiel:* AWS EC2, Microsoft Azure VMs.
  - *Deine Verantwortung:* OS installieren, Patches einspielen, Firewall am Server konfigurieren, App-Deployment.
- **PaaS (Platform as a Service):** Provider stellt das OS und die Entwicklungsplattform.
  - *Beispiel:* Heroku, Google App Engine.
  - *Deine Verantwortung:* Rein der Transport deines Programmcodes.
- **SaaS (Software as a Service):** Eine fertige Web-Anwendung.
  - *Beispiel:* Microsoft 365, Salesforce.
  - *Deine Verantwortung:* Lediglich Nutzerverwaltung und Konfiguration.

#### 2. Skalierungs-Szenarien
- **Vertikale Skalierung (Scale-up):** Ein Server wird aufgerüstet (z.B. mehr RAM). Hat physische Grenzen und verursacht Ausfallzeiten beim Upgrade.
- **Horizontale Skalierung (Scale-out):** Hinzufügen weiterer, baugleicher Server hinter einem Load Balancer. Ermöglicht nahezu unbegrenzte elastische Skalierung im Live-Betrieb (Autoscaling).

---

### Best Practices aus der Praxis
- **Zustandslose (Stateless) Server:** Wenn du horizontal skalieren möchtest, entwickle Webanwendungen zustandslos. Sitzungen (Sessions) und hochgeladene Dateien dürfen nicht auf dem lokalen Serverlaufwerk gespeichert werden, sondern müssen in Zentral-Datenbanken (z.B. Redis) oder Object-Storages (z.B. S3) ausgelagert werden.

---

### Häufige Fehlerquellen & IHK-Stolpersteine
- ⚠️ **Fehlende geografische Redundanz:** Viele Administratoren vergessen, dass auch Cloud-Rechenzentren durch Feuer oder Stromausfälle stillstehen können. Erst das Verteilen von Instanzen über mehrere physisch isolierte **Availability Zones (AZs)** garantiert echte Ausfallsicherheit (High Availability).`,
    quizQuestion: "Welche Ressource fällt laut dem 'Shared Responsibility Model' bei Infrastructure as a Service (IaaS) in den Verantwortlichkeitsbereich des Kunden?",
    quizOptions: [
      "Die Klimatisierung und Physische Absicherung der Server-Racks",
      "Das Einspielen von Sicherheits-Patches für das Betriebssystem der virtuellen Maschine",
      "Die Wartung defekter RAM-Module im Host-Server",
      "Die Firmware des Hypervisors"
    ],
    quizCorrectIndex: 1,
    quizExplanation: "Bei IaaS stellt der Provider nur die virtuelle Hardware. Das Betriebssystem (Patches, Updates, Firewalls) muss vollständig vom Kunden administriert und gesichert werden.",
    tutorSystemPrompt: "Du bist Herr Wagner, IHK-Dozent und Cloud Solution Architect. Du klärst über die Unterschiede von Cloud-Modellen auf, führst Kostenanalysen durch (TCO) und besprichst Datenschutzthemen (DSGVO).",
    tutorSuggestedPrompts: [
      "Wie berechnet man die Amortisationszeit beim Wechsel von On-Premises zur Cloud?",
      "Was bedeutet 'Vendor Lock-In' und wie kann man ihn vermeiden?",
      "Erkläre mir das Autoscaling-Prinzip bei hoher Netzlast."
    ]
  }
];

interface AISuggestedReview {
  topicName: string;
  moduleId: string;
  lessonId: string;
  reason: string;
}

interface AISuggestedNewPath {
  title: string;
  description: string;
  buttonLabel: string;
}

interface AIRecommendationsData {
  coachingMessage: string;
  recommendedReviews: AISuggestedReview[];
  recommendedNewPaths: AISuggestedNewPath[];
}

export function CategoryManager({
  customModules,
  defaultModules,
  userProgress,
  onAddCustomModule,
  onDeleteCustomModule,
  onSetChatFocus,
  onNavigateToTopic
}: CategoryManagerProps) {
  // Manual category builder state
  const [newTitle, setNewTitle] = useState("");
  const [newDesc, setNewDesc] = useState("");
  const [newLessonTitle, setNewLessonTitle] = useState("");
  const [newLessonContent, setNewLessonContent] = useState("");

  const [quizQuestion, setQuizQuestion] = useState("");
  const [quizOptions, setQuizOptions] = useState(["", "", "", ""]);
  const [quizCorrectIndex, setQuizCorrectIndex] = useState(0);
  const [quizExplanation, setQuizExplanation] = useState("");

  // AI Generation state
  const [aiTopicInput, setAiTopicInput] = useState("");
  const [isAiGenerating, setIsAiGenerating] = useState(false);
  const [aiGenError, setAiGenError] = useState("");

  // AI recommendations state
  const [recommendations, setRecommendations] = useState<AIRecommendationsData | null>(null);
  const [isRecLoading, setIsRecLoading] = useState(false);
  const [recError, setRecError] = useState("");
  const [generatingPathTitle, setGeneratingPathTitle] = useState<string | null>(null);

  // Tab inside category editor
  const [activeSubTab, setActiveSubTab] = useState<"list" | "create" | "ai-suggest" | "ai-interactive" | "ai-recommendations">("list");

  // Track newly created items for immediate feedback action buttons
  const [lastCreatedModuleId, setLastCreatedModuleId] = useState<string | null>(null);

  const fetchRecommendations = async () => {
    setIsRecLoading(true);
    setRecError("");
    try {
      const response = await fetch("/api/gemini/recommendations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          progress: userProgress,
          defaultModules,
          customModules
        })
      });

      if (!response.ok) {
        throw new Error("Fehler beim Herunterladen der KI-Empfehlungen.");
      }

      const data = await response.json();
      setRecommendations(data);
    } catch (err: any) {
      console.error(err);
      setRecError(err.message || "Es konnte keine Verbindung zum Server aufgebaut werden.");
    } finally {
      setIsRecLoading(false);
    }
  };

  const handleGenerateFromRecommend = async (path: AISuggestedNewPath) => {
    setGeneratingPathTitle(path.title);
    setRecError("");
    try {
      const response = await fetch("/api/gemini/generate-module", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic: path.title, description: path.description })
      });

      if (!response.ok) {
        throw new Error("Fehler beim Erstellen des empfohlenen Moduls.");
      }

      const generatedData = await response.json();

      const uniqueModuleId = `custom-mod-ai-${Date.now()}`;
      const uniqueLessonId = `custom-les-ai-${Date.now()}`;

      const newLesson: Lesson = {
        id: uniqueLessonId,
        title: generatedData.lessonTitle || `${generatedData.title} Einführung`,
        description: `Empfohlenes KI-generiertes Fachmodul.`,
        contentMarkdown: generatedData.lessonContentMarkdown || "# Leer",
        exercises: [
          {
            id: `custom-ex-ai-${Date.now()}`,
            title: generatedData.exerciseTitle || "KI Wissens-Check",
            type: ExerciseType.MULTIPLE_CHOICE,
            xpReward: 20,
            multipleChoice: {
              question: generatedData.quizQuestion,
              options: generatedData.quizOptions || [],
              correctAnswerIndex: generatedData.quizCorrectIndex || 0,
              explanation: generatedData.quizExplanation || "Verarbeitet."
            }
          }
        ]
      };

      const newModule: TopicModule = {
        id: uniqueModuleId,
        title: generatedData.title || path.title,
        description: generatedData.description || path.description,
        icon: "TrendingUp",
        isCustom: true,
        lessons: [newLesson]
      };

      onAddCustomModule(newModule);
      setLastCreatedModuleId(uniqueModuleId);

      // Focus onto chat tutor
      onSetChatFocus({
        title: newModule.title,
        systemPrompt: generatedData.tutorSystemPrompt || `Du bist Experte für ${newModule.title}`,
        suggestedPrompts: generatedData.tutorSuggestedPrompts || ["Was sind die Hauptpunkte?"]
      });

      alert(`🎉 Das empfohlene IHK-Modul "${newModule.title}" wurde erfolgreich generiert!`);
      setActiveSubTab("list");
    } catch (err: any) {
      console.error(err);
      alert(`Fehler bei Generierung: ${err.message}`);
    } finally {
      setGeneratingPathTitle(null);
    }
  };

  const handleOptionChange = (idx: number, val: string) => {
    const updated = [...quizOptions];
    updated[idx] = val;
    setQuizOptions(updated);
  };

  const handleManualCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newLessonTitle.trim()) {
      alert("Titel des Themenfelds und mindestens ein Lektionstitel sind erforderlich.");
      return;
    }

    const uniqueModuleId = `custom-mod-${Date.now()}`;
    const uniqueLessonId = `custom-les-${Date.now()}`;

    // Standard Multiple Choice Question setup
    const exerciseList: Exercise[] = [];
    if (quizQuestion.trim()) {
      exerciseList.push({
        id: `custom-ex-${Date.now()}`,
        title: "Themenfortschritts-Abfrage",
        type: ExerciseType.MULTIPLE_CHOICE,
        xpReward: 15,
        multipleChoice: {
          question: quizQuestion,
          options: quizOptions.filter(o => o.trim() !== ""),
          correctAnswerIndex: quizCorrectIndex,
          explanation: quizExplanation || "Gute Arbeit! Dies ist die korrekte Erklärung."
        }
      });
    }

    const newLesson: Lesson = {
      id: uniqueLessonId,
      title: newLessonTitle,
      description: "Eine vom Nutzer erstellte Lektion.",
      contentMarkdown: newLessonContent || "# Vorlesungsinhalt\nSchreibe hier die Erläuterungen.",
      exercises: exerciseList
    };

    const newModule: TopicModule = {
      id: uniqueModuleId,
      title: newTitle,
      description: newDesc || "Benutzerdefiniertes Fachgebiet.",
      icon: "Layers",
      isCustom: true,
      lessons: [newLesson]
    };

    onAddCustomModule(newModule);
    setLastCreatedModuleId(uniqueModuleId);

    // Reset Form Fields
    setNewTitle("");
    setNewDesc("");
    setNewLessonTitle("");
    setNewLessonContent("");
    setQuizQuestion("");
    setQuizOptions(["", "", "", ""]);
    setQuizCorrectIndex(0);
    setQuizExplanation("");

    // Set Tutor Suggestions
    const customTutorContext: TopicContext = {
      title: newModule.title,
      systemPrompt: `Du bist Herr Wagner, ein IHK-Prüfungscoach. Du hilfst im Fachbereich: "${newModule.title}". Antworte kompetent, nützlich und strukturiert.`,
      suggestedPrompts: [
        `Was sind die wichtigsten Kernaspekte im Thema ${newModule.title}?`,
        `Nenne mir drei IHK-typische Prüfungsfragen zu ${newModule.title}.`,
        `Wie lautet das klassische Soll-Konzept bei ${newModule.title}?`
      ]
    };

    onSetChatFocus(customTutorContext);
    alert(`Themenfeld "${newModule.title}" erfolgreich erstellt!\nDer Chat-Tutor wurde parallel auf dieses Thema scharfgestellt.`);
  };

  // Instant pre-designed template import
  const handleImportRecommended = (rec: typeof RECOMMENDATIONS[0]) => {
    const uniqueModuleId = `custom-mod-rec-${rec.id}-${Date.now()}`;
    const uniqueLessonId = `custom-les-rec-${rec.id}-${Date.now()}`;

    // Check if already contains
    const alreadyExists = customModules.some((m) => m.title === rec.title);
    if (alreadyExists) {
      alert("Dieses Themenmodul wurde bereits in deinen Lehrplan importiert!");
      return;
    }

    const newLesson: Lesson = {
      id: uniqueLessonId,
      title: rec.lessonTitle,
      description: "Fachlektion aus professionellen Prüfungsvorlagen.",
      contentMarkdown: rec.lessonContent,
      exercises: [
        {
          id: `custom-ex-rec-${rec.id}-${Date.now()}`,
          title: `Quiz: ${rec.title}`,
          type: ExerciseType.MULTIPLE_CHOICE,
          xpReward: 20,
          multipleChoice: {
            question: rec.quizQuestion,
            options: rec.quizOptions,
            correctAnswerIndex: rec.quizCorrectIndex,
            explanation: rec.quizExplanation
          }
        }
      ]
    };

    const newModule: TopicModule = {
      id: uniqueModuleId,
      title: rec.title,
      description: rec.description,
      icon: rec.icon,
      isCustom: true,
      lessons: [newLesson]
    };

    onAddCustomModule(newModule);
    setLastCreatedModuleId(uniqueModuleId);

    // Auto-Focus onto Chat tutor
    onSetChatFocus({
      title: rec.title,
      systemPrompt: rec.tutorSystemPrompt,
      suggestedPrompts: rec.tutorSuggestedPrompts
    });

    alert(`Empfehlung "${rec.title}" importiert!\n1. Kurs ist jetzt in 'Kurse & Lehrmodule' verfügbar.\n2. Prüfungscoach (Chat) wurde automatisch darauf spezialisiert.`);
  };

  // Interactive AI Module Generator using Gemini API
  const handleAiInteractiveGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiTopicInput.trim()) return;

    setIsAiGenerating(true);
    setAiGenError("");

    try {
      const response = await fetch("/api/gemini/generate-module", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic: aiTopicInput })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Unerwarteter Fehler bei der Modulgenerierung.");
      }

      const generatedData = await response.json();

      const uniqueModuleId = `custom-mod-ai-${Date.now()}`;
      const uniqueLessonId = `custom-les-ai-${Date.now()}`;

      const newLesson: Lesson = {
        id: uniqueLessonId,
        title: generatedData.lessonTitle || `${generatedData.title} Einführung`,
        description: `KI-generierter Fachbeitrag für die Prüfungsvorbereitung.`,
        contentMarkdown: generatedData.lessonContentMarkdown || "# Fehlender Text",
        exercises: [
          {
            id: `custom-ex-ai-${Date.now()}`,
            title: generatedData.exerciseTitle || "KI Wissens-Check",
            type: ExerciseType.MULTIPLE_CHOICE,
            xpReward: 20,
            multipleChoice: {
              question: generatedData.quizQuestion,
              options: generatedData.quizOptions || [],
              correctAnswerIndex: generatedData.quizCorrectIndex || 0,
              explanation: generatedData.quizExplanation || "Flüssig verarbeitet."
            }
          }
        ]
      };

      const newModule: TopicModule = {
        id: uniqueModuleId,
        title: generatedData.title || aiTopicInput,
        description: generatedData.description || `KI-Generiertes Spezialthemenfeld zu ${aiTopicInput}`,
        icon: "Sparkles",
        isCustom: true,
        lessons: [newLesson]
      };

      onAddCustomModule(newModule);
      setLastCreatedModuleId(uniqueModuleId);
      setAiTopicInput("");

      // Set Chat Coach Focus
      onSetChatFocus({
        title: newModule.title,
        systemPrompt: generatedData.tutorSystemPrompt || `Du bist Experte für ${newModule.title}`,
        suggestedPrompts: generatedData.tutorSuggestedPrompts || ["Was sind die Hauptpunkte?"]
      });

      alert(`🎉 Das KI-Lernmodul "${newModule.title}" wurde erfolgreich generiert! Es ist ab sofort einsatzbereit.`);

    } catch (err: any) {
      console.error(err);
      setAiGenError(err.message || "Es konnte keine Verbindung zum Server aufgebaut werden. Prüfen Sie Ihren API-Key.");
    } finally {
      setIsAiGenerating(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6" id="category-manager-container">
      {/* Intro Banner */}
      <div className="bg-gradient-to-r from-blue-900/60 to-slate-800 p-6 rounded-lg border border-slate-700 shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-[10px] uppercase font-bold tracking-widest text-blue-400 font-mono">Personalisierung</span>
            <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2 mt-0.5">
              <FolderLock className="w-5.5 h-5.5 text-blue-400 shrink-0" />
              Spezielle Kategorien & Eigene Lernfelder (IHK)
            </h2>
            <p className="text-xs text-slate-300 mt-1 max-w-2xl leading-relaxed">
              Passe deine IHK-Vorbereitung gezielt an. Erstelle individuelle Kategoriefelder, importiere fachbezogene Lehrvorschläge, oder nutze den integrierten KI-Generator, um anspruchsvolle Lektionen, Quizzes und passende Chat-Tutor Focus Profile mit nur einem Klick zu kreieren.
            </p>
          </div>
          <Lightbulb className="w-12 h-12 text-blue-400/20 shrink-0 hidden md:block" />
        </div>
      </div>

      {/* Sub menu tabs inside Category system */}
      <div className="flex border-b border-slate-700/80 gap-1 overflow-x-auto">
        <button
          onClick={() => setActiveSubTab("list")}
          className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-all border-b-2 cursor-pointer ${
            activeSubTab === "list"
              ? "border-blue-500 text-blue-400 font-bold bg-blue-500/5 rounded-t-md"
              : "border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-800/40"
          }`}
        >
          Übersicht & Verwaltung
        </button>
        <button
          onClick={() => setActiveSubTab("ai-recommendations")}
          className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-all border-b-2 cursor-pointer flex items-center gap-1.5 ${
            activeSubTab === "ai-recommendations"
              ? "border-amber-500 text-amber-400 font-bold bg-amber-500/5 rounded-t-md"
              : "border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-800/40"
          }`}
        >
          <TrendingUp className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
          <span>KI-Empfehlungen</span>
          <span className="text-[8px] bg-amber-500/20 text-amber-400 px-1 py-0.5 rounded font-bold font-mono">NEU</span>
        </button>
        <button
          onClick={() => setActiveSubTab("ai-suggest")}
          className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-all border-b-2 cursor-pointer flex items-center gap-1.5 ${
            activeSubTab === "ai-suggest"
              ? "border-blue-500 text-blue-400 font-bold bg-blue-500/5 rounded-t-md"
              : "border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-800/40"
          }`}
        >
          <Lightbulb className="w-3.5 h-3.5 text-amber-400" />
          Dozenten-Vorschläge (Schnell-Import)
        </button>
        <button
          onClick={() => setActiveSubTab("ai-interactive")}
          className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-all border-b-2 cursor-pointer flex items-center gap-1.5 ${
            activeSubTab === "ai-interactive"
              ? "border-blue-500 text-blue-400 font-bold bg-blue-500/5 rounded-t-md"
              : "border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-800/40"
          }`}
        >
          <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
          KI-Lernfeld-Generator
        </button>
        <button
          onClick={() => setActiveSubTab("create")}
          className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-all border-b-2 cursor-pointer flex items-center gap-1.5 ${
            activeSubTab === "create"
              ? "border-blue-500 text-blue-400 font-bold bg-blue-500/5 rounded-t-md"
              : "border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-800/40"
          }`}
        >
          <Plus className="w-3.5 h-3.5" />
          Manuelle Erstellung
        </button>
      </div>

      {/* SUB-TABCONTENT 1: OVERVIEW AND MANAGEMENT */}
      {activeSubTab === "list" && (
        <div className="space-y-6">
          {/* Action Callouts for last created item */}
          {lastCreatedModuleId && (
            <div className="bg-emerald-950/30 border border-emerald-500/30 p-3.5 rounded-lg flex flex-wrap items-center justify-between gap-3 text-xs text-emerald-400">
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Dein erstelltes Modul ist aktiv und steht zum Lernen im Portal bereit!</span>
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    const mod = customModules.find((m) => m.id === lastCreatedModuleId);
                    if (mod) {
                      onNavigateToTopic(mod.id, mod.lessons[0]?.id || "");
                    }
                  }}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-1 px-3 rounded transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Jetzt lernen</span>
                </button>
                <button
                  onClick={() => setLastCreatedModuleId(null)}
                  className="text-slate-400 hover:text-slate-200 p-1 font-semibold"
                >
                  Ausblenden
                </button>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Standard Primary Categories header */}
            <div className="md:col-span-2 lg:col-span-3 border-b border-slate-850 pb-1 mt-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono">Standard IHK-Lehrplanfächer</h3>
            </div>

            {defaultModules.map((m) => (
              <div key={m.id} className="bg-[#1e293b]/40 border border-slate-800 rounded-lg p-4 flex flex-col justify-between shadow opacity-85">
                <div>
                  <h4 className="text-xs font-bold text-slate-200 flex items-center justify-between">
                    <span>{m.title}</span>
                    <span className="text-[9px] bg-slate-800 text-slate-400 py-0.5 px-1.5 rounded font-mono font-bold uppercase">Static</span>
                  </h4>
                  <p className="text-[10px] text-slate-400 mt-1.5 min-h-[30px] line-clamp-2">{m.description}</p>
                </div>
                <div className="border-t border-slate-800/80 pt-3 mt-3 flex items-center justify-between text-[11px]">
                  <span className="text-slate-500 font-mono font-bold">{m.lessons.length} Lektionen</span>
                  <button
                    onClick={() => onNavigateToTopic(m.id, m.lessons[0]?.id || "")}
                    className="text-blue-400 hover:text-blue-300 font-semibold flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>Lehrplan öffnen</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}

            {/* Custom User Categories header */}
            <div className="md:col-span-2 lg:col-span-3 border-b border-slate-850 pb-1 mt-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono flex items-center gap-1.5">
                <span>Eigene personalisierte Kategorien</span>
                <span className="text-[10px] font-mono text-emerald-400 font-bold bg-emerald-500/10 px-2 rounded">{customModules.length}</span>
              </h3>
            </div>

            {customModules.length === 0 ? (
              <div className="md:col-span-2 lg:col-span-3 text-center bg-[#1e293b]/20 border border-dashed border-slate-800 p-8 rounded-lg">
                <Layers className="mx-auto w-8 h-8 text-slate-600 mb-2" />
                <p className="text-xs text-slate-400 font-medium">Bislang keine eigenen Kategoriefelder angelegt.</p>
                <p className="text-[10px] text-slate-500 mt-1 max-w-sm mx-auto">
                  Verwende den <strong>KI-Lernfeld-Generator</strong> oder lade einen der <strong>Dozenten-Vorschläge</strong>, um sofort personalisiertes Fachtraining aufzunehmen.
                </p>
              </div>
            ) : (
              customModules.map((m) => (
                <div key={m.id} className="bg-[#1e293b] border border-blue-500/20 hover:border-blue-500/30 rounded-lg p-4 flex flex-col justify-between shadow-md transition-all">
                  <div>
                    <h4 className="text-xs font-bold text-slate-200 flex items-center justify-between">
                      <span className="truncate pr-2">{m.title}</span>
                      <span className="text-[9px] bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 py-0.5 px-2 rounded font-mono font-bold uppercase">Eigene</span>
                    </h4>
                    <p className="text-[10px] text-slate-400 mt-1.5 min-h-[30px] line-clamp-2 leading-relaxed">{m.description}</p>
                  </div>
                  <div className="border-t border-slate-800 pt-3 mt-3 space-y-2.5">
                    <div className="flex items-center justify-between text-[11px] text-slate-500 font-mono">
                      <span>Lektionen: {m.lessons.length}</span>
                      <span className="text-blue-400">{m.lessons[0]?.exercises.length || 0} Quiz-Fragen</span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-center text-[10px] pt-1">
                      <button
                        onClick={() => onNavigateToTopic(m.id, m.lessons[0]?.id || "")}
                        className="bg-slate-800 hover:bg-slate-700 text-slate-200 py-1.5 px-2 rounded transition-all cursor-pointer flex items-center justify-center gap-1 font-semibold"
                      >
                        <BookOpen className="w-3 h-3" />
                        <span>Kurs öffnen</span>
                      </button>

                      <button
                        onClick={() => onDeleteCustomModule(m.id)}
                        className="bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-400 py-1.5 px-2 rounded transition-all cursor-pointer flex items-center justify-center gap-1 font-semibold"
                        title="Themenfeld löschen"
                      >
                        <Trash2 className="w-3 h-3" />
                        <span>Löschen</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* SUB-TABCONTENT: KI-RECOMMENDATIONS */}
      {activeSubTab === "ai-recommendations" && (
        <div className="space-y-6 animate-fade-in">
          {/* Diagnostic Stats Header */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-[#1e293b]/60 border border-slate-800 p-4 rounded-xl flex items-center gap-3 shadow-md">
              <div className="p-2.5 bg-blue-500/10 text-blue-400 rounded-lg shrink-0">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] text-slate-400 uppercase font-mono font-bold tracking-wider">Aktuelles Niveau</p>
                <p className="text-sm font-extrabold text-slate-200">Level {userProgress.level}</p>
              </div>
            </div>
            <div className="bg-[#1e293b]/60 border border-slate-800 p-4 rounded-xl flex items-center gap-3 shadow-md">
              <div className="p-2.5 bg-emerald-500/10 text-emerald-400 rounded-lg shrink-0">
                <Plus className="w-5 h-5 text-emerald-400" />
              </div>
              <div>
                <p className="text-[10px] text-slate-400 uppercase font-mono font-bold tracking-wider">Erfahrungspunkte</p>
                <p className="text-sm font-extrabold text-slate-200">{userProgress.xp} XP</p>
              </div>
            </div>
            <div className="bg-[#1e293b]/60 border border-slate-800 p-4 rounded-xl flex items-center gap-3 shadow-md">
              <div className="p-2.5 bg-purple-500/10 text-purple-400 rounded-lg shrink-0">
                <CheckCircle2 className="w-5 h-5 text-purple-400" />
              </div>
              <div>
                <p className="text-[10px] text-slate-400 uppercase font-mono font-bold tracking-wider">Erledigte Lektionen</p>
                <p className="text-sm font-extrabold text-slate-200">{userProgress.completedLessons.length} Lektionen beendet</p>
              </div>
            </div>
          </div>

          {!recommendations && !isRecLoading && (
            <div className="bg-[#1e293b] border border-slate-705 rounded-xl p-8 text-center space-y-4 shadow-lg max-w-2xl mx-auto">
              <div className="w-16 h-16 bg-amber-500/10 rounded-full flex items-center justify-center mx-auto text-amber-400">
                <TrendingUp className="w-8 h-8 animate-pulse" />
              </div>
              <div className="space-y-1.5">
                <h3 className="font-extrabold text-slate-100 text-sm">Persönliche KI-Leistungsanalyse starten</h3>
                <p className="text-xs text-slate-400 leading-relaxed max-w-md mx-auto">
                  Unser KI-Modulpilot analysiert deine bisher absolvierten Quizzes und Lehrmodule. Du erhältst ein individuelles Dozenten-Feedback von Herrn Wagner, gezielte Vorschläge zur Wissensauffrischung und maßgeschneiderte neue Lernpfade, die du direkt per Klick generieren kannst!
                </p>
              </div>
              <button
                type="button"
                onClick={fetchRecommendations}
                className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs py-2.5 px-6 rounded-lg transition-all active:scale-95 cursor-pointer shadow-md select-none"
              >
                Lernanalyse generieren
              </button>
            </div>
          )}

          {isRecLoading && (
            <div className="bg-[#1e293b] border border-slate-700 rounded-xl p-12 text-center space-y-4 shadow-lg max-w-xl mx-auto">
              <Loader2 className="w-8 h-8 text-amber-400 animate-spin mx-auto animate-pulse" />
              <div className="space-y-1">
                <h3 className="text-xs font-bold text-slate-200 uppercase tracking-widest font-mono">KI-Prüfer berät sich...</h3>
                <p className="text-[11px] text-slate-400 leading-relaxed max-w-sm mx-auto">
                  Analysiere Lernhistorie, vergleiche mit IHK-Prüfungskatalogen und plane deine optimale Wiederholungsstrategie...
                </p>
              </div>
            </div>
          )}

          {recError && (
            <div className="bg-red-950/20 border border-red-900/40 p-4 rounded-lg text-xs text-red-300 font-mono max-w-2xl mx-auto">
              ⚠️ <strong>Fehler bei der Analyse:</strong> {recError}
              <button
                type="button"
                onClick={fetchRecommendations}
                className="block text-blue-400 hover:underline font-bold mt-2 font-sans cursor-pointer"
              >
                Erneut versuchen
              </button>
            </div>
          )}

          {recommendations && !isRecLoading && (
            <div className="space-y-6">
              {/* Coach Wagner Quotation Box */}
              <div className="bg-slate-900/75 border-l-4 border-amber-500 p-5 rounded-r-xl relative overflow-hidden shadow-lg border border-slate-800">
                <div className="absolute right-3 top-3 opacity-5 shrink-0 text-slate-500">
                  <Sparkles className="w-12 h-12" />
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 bg-amber-500/10 border border-amber-500/20 text-amber-400 rounded-full flex items-center justify-center font-bold text-base shrink-0 select-none">
                    W
                  </div>
                  <div className="space-y-1">
                    <p className="text-[11px] font-bold text-amber-400 uppercase tracking-wider font-mono">
                      Feedback von Herrn Wagner (IHK-Coach)
                    </p>
                    <p className="text-xs leading-relaxed text-slate-200 italic font-medium">
                      "{recommendations.coachingMessage}"
                    </p>
                  </div>
                </div>
              </div>

              {/* Recommended Reviews (Themenwiederholungen) */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono">
                  1. Individuelle Themenwiederholungen & Festigung
                </h4>
                {recommendations.recommendedReviews.length === 0 ? (
                  <p className="text-xs text-slate-400 italic bg-[#1e293b]/10 p-4 rounded-lg border border-slate-800">Keine aktuellen Wiederholungen vorgeschlagen. Mach weiter so!</p>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {recommendations.recommendedReviews.map((rev, idx) => (
                      <div key={idx} className="bg-[#1e293b] border border-slate-850 p-4 rounded-xl flex flex-col justify-between shadow-md hover:border-slate-800 transition-colors">
                        <div className="space-y-1.5">
                          <span className="text-[8px] bg-[#a855f7]/10 text-[#c084fc] px-1.5 py-0.5 rounded font-bold font-mono tracking-wider uppercase">Review</span>
                          <h4 className="text-xs font-bold text-slate-200 mt-1">{rev.topicName}</h4>
                          <p className="text-[10px] text-slate-400 leading-relaxed">{rev.reason}</p>
                        </div>
                        <div className="pt-3 mt-3 border-t border-slate-800/80 flex justify-end">
                          <button
                            type="button"
                            onClick={() => onNavigateToTopic(rev.moduleId, rev.lessonId)}
                            className="bg-slate-800 hover:bg-slate-750 text-blue-400 text-[10px] font-bold py-1.5 px-3 rounded cursor-pointer transition-colors flex items-center gap-1"
                          >
                            <span>Lerneinheit starten</span>
                            <ArrowRight className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Recommended New Paths (Neue Lernpfade / Custom Modules) */}
              <div className="space-y-3 pt-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono">
                  2. Empfohlene neue Lernpfade (Spezialisierte Themenerweiterungen)
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {recommendations.recommendedNewPaths.map((path, idx) => {
                    const isGeneratingThis = generatingPathTitle === path.title;
                    return (
                      <div key={idx} className="bg-[#1e293b] border border-amber-500/10 hover:border-amber-500/20 p-5 rounded-xl flex flex-col justify-between shadow-md transition-all">
                        <div className="space-y-2">
                          <span className="text-[8px] bg-amber-500/10 text-amber-400 px-1.5 py-0.5 rounded font-bold font-mono tracking-widest uppercase flex items-center w-max gap-1">
                            <Sparkles className="w-3 h-3" />
                            <span>Vorschlag</span>
                          </span>
                          <h4 className="text-xs font-bold text-slate-100">{path.title}</h4>
                          <p className="text-[10px] text-slate-400 leading-relaxed font-sans">{path.description}</p>
                        </div>
                        <div className="pt-4 mt-3 border-t border-slate-800/80 flex items-center justify-between">
                          <span className="text-[9px] font-mono text-slate-500 font-bold uppercase tracking-wider">IHK-RELEVANZ: HOCH</span>
                          <button
                            type="button"
                            onClick={() => handleGenerateFromRecommend(path)}
                            disabled={generatingPathTitle !== null}
                            className="bg-indigo-650 hover:bg-indigo-600 disabled:bg-slate-850 disabled:text-slate-500 text-white font-bold text-[10px] py-1.5 px-3 rounded transition-colors cursor-pointer flex items-center gap-1.5 select-none"
                          >
                            {isGeneratingThis ? (
                              <>
                                <Loader2 className="w-3 h-3 animate-spin" />
                                <span>Lernfeld wird erstellt...</span>
                              </>
                            ) : (
                              <>
                                <Sparkles className="w-3 h-3 text-indigo-300" />
                                <span>{path.buttonLabel || "Kurs generieren"}</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* SUB-TABCONTENT 2: EXPERT RECOMMENDATIONS (DOZENTEN VORSCHLÄGE) */}
      {activeSubTab === "ai-suggest" && (
        <div className="space-y-4">
          <div className="bg-[#1e293b] border border-slate-700 rounded-lg p-4 text-xs text-slate-300">
            <h3 className="font-bold text-slate-100 flex items-center gap-1.5 mb-1 text-sm">
              <Lightbulb className="w-4 h-4 text-amber-400" />
              Standardisierte Prüfungs-Vorschläge
            </h3>
            <p className="leading-relaxed">
              Hier findest du sorgfältig vorkonfigurierte Lernthemen, die exakt an die IHK-Berufsbildprüfungsrichtlinien angepasst sind, aber im klassischen Lehrplan häufig zu kurz kommen. Mit einem einzigen Klick kannst du diese in deine Vorbereitung übernehmen – das System erstellt die Kurse, schaltet den passenden interaktiven Multiple-Choice-Test frei und programmiert den AI Chat-Tutor auf dieses Fachgebiet scharf!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-1">
            {RECOMMENDATIONS.map((r) => {
              const imported = customModules.some((m) => m.title === r.title);
              return (
                <div key={r.id} className="bg-[#1e293b] border border-slate-700 hover:border-slate-650 rounded-xl p-5 flex flex-col justify-between shadow-lg transition-all relative overflow-hidden">
                  {imported && (
                    <div className="absolute top-2 right-2 bg-emerald-500/10 border border-emerald-500/25 px-2 py-0.5 rounded text-[8px] font-bold text-emerald-400 font-mono tracking-wider uppercase">
                      Bereits Importiert
                    </div>
                  )}

                  <div className="space-y-2">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2 bg-blue-500/10 text-blue-400 rounded-md">
                        {r.id === "rec-docker" ? <Cpu className="w-4 h-4" /> :
                         r.id === "rec-firewall" ? <FolderLock className="w-4 h-4" /> :
                         r.id === "rec-databases" ? <Lightbulb className="w-4 h-4" /> :
                         <Layers className="w-4 h-4" />}
                      </div>
                      <h4 className="text-xs font-bold text-slate-100">{r.title}</h4>
                    </div>
                    <p className="text-[10px] text-slate-400 leading-relaxed min-h-[36px]">{r.description}</p>

                    <div className="bg-[#0f172a] border border-slate-800 p-2.5 rounded text-[10px] space-y-1">
                      <p className="text-blue-400 font-semibold font-mono uppercase text-[8px] tracking-wide">Kursbestandteile:</p>
                      <p className="text-slate-300">• Lektion: <span className="text-slate-400 font-medium">{r.lessonTitle}</span></p>
                      <p className="text-slate-300">• Übungsmodul: <span className="text-slate-400 font-medium">1x IHK Multiple Choice Quiz (+20 XP)</span></p>
                      <p className="text-slate-300">• Chat-Tutor Option: <span className="text-slate-400 font-medium">Herr Wagner (Expertenmodus)</span></p>
                    </div>
                  </div>

                  <div className="pt-4 mt-3 border-t border-slate-800 flex justify-end">
                    <button
                      onClick={() => handleImportRecommended(r)}
                      disabled={imported}
                      className={`text-[10px] font-bold py-2 px-4 rounded transition-all cursor-pointer flex items-center gap-1.5 ${
                        imported
                          ? "bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-705"
                          : "bg-blue-600 hover:bg-blue-500 text-white shadow-md"
                      }`}
                    >
                      {imported ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                      <span>{imported ? "In Lehrplan aktiv" : "In Lehrplan importieren"}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* SUB-TABCONTENT 3: AI INTERACTIVE GENERATOR (GEMINI POWERED) */}
      {activeSubTab === "ai-interactive" && (
        <div className="space-y-4">
          <div className="bg-[#1e293b] border border-slate-700 rounded-lg p-5 space-y-4 shadow-md">
            <div className="flex items-start gap-3">
              <div className="p-2.5 bg-indigo-500/10 rounded-lg text-indigo-400">
                <Sparkles className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h3 className="font-bold text-slate-100 text-sm">Interaktiver KI-Generierer (Powered by Gemini)</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Du möchtest ein Nischen-Thema oder ein hochspezifisches Modul vorbereiten (z. B. "Kubernetes Netzwerkarchitektur", "Ansible Playbooks für Backups", "Samba active directory Integration")? Gib dein Wunsch-Thema einfach unten ein. Unser integriertes Gemini KI-Modell erstellt dir in wenigen Sekunden eine professionelle, didaktisch geschriebene Lektion, passende IHK-Prüfungsquizfragen, und programmiert einen Chatbot-Spezialisten auf dein Gewünschtes Thema scharf!
                </p>
              </div>
            </div>

            <form onSubmit={handleAiInteractiveGenerate} className="pt-3 border-t border-slate-800 space-y-4">
              <div>
                <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2 font-mono">Gewünschtes Fachthema oder Technologie eingeben:</label>
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="text"
                    value={aiTopicInput}
                    onChange={(e) => setAiTopicInput(e.target.value)}
                    disabled={isAiGenerating}
                    placeholder="z.B. Kubernetes Orchestrierung & Pod-Netze, IPv6 Migration, Linux Ansible"
                    className="flex-1 bg-[#0f172a] border-2 border-slate-700/80 focus:border-blue-500 text-slate-100 font-sans text-xs p-3 rounded-lg outline-none focus:ring-0 disabled:opacity-50"
                    required
                  />

                  <button
                    type="submit"
                    disabled={isAiGenerating || !aiTopicInput.trim()}
                    className="bg-indigo-650 hover:bg-indigo-600 disabled:bg-slate-800 disabled:text-slate-500 text-white font-bold text-xs py-3 px-6 rounded-lg transition-all active:scale-95 disabled:scale-100 flex items-center justify-center gap-1.5 shrink-0 select-none cursor-pointer"
                  >
                    {isAiGenerating ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>KI generiert Lektion...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4 animate-pulse-slow" />
                        <span>Kursfeld generieren (-0s)</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {aiGenError && (
                <div className="bg-red-950/20 border border-red-900/40 p-3 rounded text-xs text-red-400 font-mono">
                  ⚠️ <strong>Generierungsfehler</strong>: {aiGenError}
                </div>
              )}
            </form>
          </div>

          {/* Prompt inspiration recommendations for AI generation */}
          <div className="bg-[#1e293b]/50 border border-slate-800 rounded-lg p-4 space-y-2.5">
            <h4 className="text-[10px] text-slate-400 uppercase tracking-widest font-mono font-bold">Inspirationsquellen für Generierungen:</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
              {[
                "Ansible IT-Automatisierung",
                "IPv6 Adressierungs-Konzepte",
                "Gitlab CI/CD Deployments",
                "RAID 6 vs. RAID 10 Vertiefung",
                "USV & Ausfallsicherheit",
                "Gefahr durch DDoS & Cloudflare"
              ].map((item) => (
                <button
                  key={item}
                  onClick={() => {
                    if (!isAiGenerating) setAiTopicInput(item);
                  }}
                  className="bg-slate-800/40 hover:bg-slate-800 p-2.5 rounded text-left text-xs border border-slate-705/55 text-slate-300 transition-colors truncate cursor-pointer font-medium"
                >
                  ✨ {item}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SUB-TABCONTENT 4: MANUAL CATEGORY BUILDER */}
      {activeSubTab === "create" && (
        <form onSubmit={handleManualCreate} className="bg-[#1e293b] border border-slate-700 rounded-xl p-5 space-y-4 shadow-xl">
          <div className="border-b border-slate-800 pb-2">
            <h3 className="font-bold text-slate-100 text-sm">Neues Lehrfach / Kategorie manuell anlegen</h3>
            <p className="text-[10px] text-slate-400">Trage hier die Daten ein, um deine eigenen Vorlesungen und Testfragen zu hinterlegen.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <div>
                <label className="block text-[10px] font-mono font-semibold text-slate-400 mb-1">TITEL DES NEUEN LERNFELDS (MAIN CATEGORY):</label>
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full bg-[#0f172a] border border-slate-700 text-xs p-2.5 rounded focus:ring-1 focus:ring-blue-500 outline-none text-slate-200"
                  placeholder="z.B. ITIL v4 Change Management"
                  required
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono font-semibold text-slate-400 mb-1">KURZBESCHREIBUNGSFELD (MAX. 120 ZEICHEN):</label>
                <input
                  type="text"
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  className="w-full bg-[#0f172a] border border-slate-700 text-xs p-2.5 rounded focus:ring-1 focus:ring-blue-500 outline-none text-slate-200"
                  placeholder="z.B. Verständnis des Incident- und Change Management nach ITILv4 Standards."
                />
              </div>

              <div className="border border-slate-800 p-3.5 rounded bg-[#0f172a] space-y-3">
                <span className="text-[10px] uppercase font-bold tracking-wider text-emerald-400 font-mono">Lektion 1 der Kategorie</span>

                <div>
                  <label className="block text-[10px] font-mono text-slate-400 mb-1">LEKTIONSTITEL:</label>
                  <input
                    type="text"
                    value={newLessonTitle}
                    onChange={(e) => setNewLessonTitle(e.target.value)}
                    className="w-full bg-[#1e293b] border border-slate-705 text-xs p-2 rounded text-slate-200 focus:ring-1 focus:ring-blue-500 outline-none"
                    placeholder="z.B. ITIL-Rollen im Servicebetrieb"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-mono text-slate-400 mb-1">LERNINHALT (UNTERSTÜTZT MARKDOWN):</label>
                  <textarea
                    value={newLessonContent}
                    onChange={(e) => setNewLessonContent(e.target.value)}
                    className="w-full bg-[#1e293b] border border-slate-705 text-xs p-2 rounded h-28 text-slate-200 focus:ring-1 focus:ring-blue-500 outline-none font-sans"
                    placeholder="# ITIL Change Management&#10;Ein Change requests (RfC) wird durch den Change Manager klassifiziert und vom Change Advisory Board (CAB) beschlossen..."
                  />
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="border border-slate-800 p-3.5 rounded bg-[#0f172a] space-y-3.5 h-full flex flex-col justify-between">
                <div className="space-y-3">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-blue-400 font-mono">Optionale IHK-Quiz Frage für diese Lektion</span>

                  <div>
                    <label className="block text-[10px] font-mono text-slate-400 mb-0.5">MC-FRAGESTELLUNG:</label>
                    <input
                      type="text"
                      value={quizQuestion}
                      onChange={(e) => setQuizQuestion(e.target.value)}
                      className="w-full bg-[#1e293b] border border-slate-705 text-xs p-1.5 rounded text-slate-200"
                      placeholder="z.B. Wer stimmt einem Emergency Change nach ITILv4 standardmäßig zu?"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {quizOptions.map((opt, oIdx) => (
                      <div key={oIdx}>
                        <label className="block text-[9px] text-slate-500 font-mono">OPTION {oIdx + 1}:</label>
                        <input
                          type="text"
                          value={opt}
                          onChange={(e) => handleOptionChange(oIdx, e.target.value)}
                          className="w-full bg-[#1e293b] border border-slate-705 text-[11px] p-1.5 rounded text-slate-200"
                          placeholder={`Option ${oIdx + 1}`}
                        />
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    <div>
                      <label className="block text-[10px] font-mono text-slate-400 mb-1">RICHTIGER OPTION-INDEX (0-BASIERT):</label>
                      <select
                        value={quizCorrectIndex}
                        onChange={(e) => setQuizCorrectIndex(Number(e.target.value))}
                        className="w-full bg-[#1e293b] border border-slate-705 text-slate-200 text-xs p-1 px-1.5 rounded outline-none"
                      >
                        <option value={0}>Option 1 ist richtig</option>
                        <option value={1}>Option 2 ist richtig</option>
                        <option value={2}>Option 3 ist richtig</option>
                        <option value={3}>Option 4 ist richtig</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono text-slate-400 mb-0.5">ERKLÄRUNG DER ANTWORT:</label>
                      <input
                        type="text"
                        value={quizExplanation}
                        onChange={(e) => setQuizExplanation(e.target.value)}
                        className="w-full bg-[#1e293b] border border-slate-705 text-[11px] p-1.5 rounded text-slate-200"
                        placeholder="z.B. Der EC-Manager zusammen mit dem Emergency Change Advisory Board."
                      />
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded text-xs transition-colors cursor-pointer flex items-center justify-center gap-1 shadow"
                >
                  <Plus className="w-4 h-4" />
                  <span>Themenfeld & Lektion manuell anlegen</span>
                </button>
              </div>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}
