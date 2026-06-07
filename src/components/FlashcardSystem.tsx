/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { 
  Layers, 
  CheckCircle, 
  XCircle, 
  RotateCcw, 
  HelpCircle, 
  ArrowRight, 
  ArrowLeft, 
  BookOpen, 
  Zap, 
  Eye, 
  Award,
  Terminal,
  Server,
  Network,
  FileText,
  BookmarkCheck
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface Flashcard {
  id: string;
  category: "linux" | "network" | "hardware" | "ihk";
  categoryLabel: string;
  front: string;
  frontSub?: string;
  back: string;
  bestPractice?: string;
  commonPitfall?: string;
}

interface FlashcardSystemProps {
  onXPAwarded: (xp: number) => void;
}

type FilterCategory = "all" | "linux" | "network" | "hardware" | "ihk";

export function FlashcardSystem({ onXPAwarded }: FlashcardSystemProps) {
  // 1. Static high-quality FISI flashcard database
  const initialCards: Flashcard[] = [
    {
      id: "f1",
      category: "linux",
      categoryLabel: "Linux-Befehle & Admins",
      front: "chmod 755 script.sh",
      frontSub: "Wie lauten die Berechtigungen im Detail?",
      back: "Setzt die Zugriffsrechte wie folgt:\n- Besitzer (User): Lesen, Schreiben, Ausführen (7 -> rwx)\n- Gruppe (Group): Lesen, Ausführen (5 -> r-x)\n- Andere (Others): Lesen, Ausführen (5 -> r-x)",
      bestPractice: "Verwende für administrative oder automatisierte Executables immer chmod 750 oder 700 statt des ungesicherten chmod 777, um unberechtigten Zugriff zu verhindern.",
      commonPitfall: "Falls das Verzeichnis selbst kein Ausführungsrecht (x) besitzt, nützt auch das x-Recht an einer einzelnen Datei im Verzeichnis nichts, da man den Ordner nicht betreten kann."
    },
    {
      id: "f2",
      category: "linux",
      categoryLabel: "Linux-Befehle & Admins",
      front: "chown -R www-data:www-data /var/www/html",
      frontSub: "Erklärung des Befehls",
      back: "Ändert rekursiv (-R) den Besitzer auf den Systembenutzer 'www-data' und die primäre UNIX-Gruppe auf 'www-data' für das gesamte Apache/Nginx Web-Verzeichnis.",
      bestPractice: "Zuweisung minimierter Schreibrechte für Web-Verzeichnisse: Lass Dateien standardmäßig root gehören und gib nur Upload-Ordnern den Schreibzugriff für den www-data Apache-User.",
      commonPitfall: "Ein Vergessen des Flags '-R' ändert nur das Root-Verzeichnis selbst, was zu schwer lokalisierbaren Berechtigungsfehlern der Web-Anwendung in Unterordnern führt."
    },
    {
      id: "f3",
      category: "linux",
      categoryLabel: "Linux-Befehle & Admins",
      front: "systemctl enable --now docker",
      frontSub: "Zweck & Parameter-Bedeutung",
      back: "Aktiviert den Docker-Dienst für den automatischen Systemstart (enable) und startet den Dienst gleichzeitig ohne Verzögerung im aktuellen Zustand (--now).",
      bestPractice: "Nutze '--now' statt zwei separate Aufrufe (enable + start) zu tippen – dies spart Zeit und konsolidiert Shell-Skripte.",
      commonPitfall: "Verwechslung von 'enable' (Autostart anrichten) und 'start' (aktuell booten). Ein reiner systemctl enable bootet den Dienst im aktuellen Runlevel noch nicht!"
    },
    {
      id: "f4",
      category: "linux",
      categoryLabel: "Linux-Befehle & Admins",
      front: "journalctl -u ssh -f",
      frontSub: "Wie reagiert dieser Protokollabruf?",
      back: "Greift auf das systemd-Journal zu und filtert nach Logs der Unit 'ssh' (-u) und aktualisiert die Ansicht sofort fortlaufend am Bildschirmende (-f / follow).",
      bestPractice: "Ideal für die zeitkritische Live-Analyse von fehlgeschlagenen Authentifizierungsversuchen bei Brute-Force-Security-Scans.",
      commonPitfall: "Bei extremen Serverauslastungen fluten zu viele Meldungen die SSH-Shell. Limitiere bei Bedarf mit dem Parameter -n 50 auf die letzten 50 Zeilen."
    },
    {
      id: "f5",
      category: "network",
      categoryLabel: "Netzwerke & Ports",
      front: "TCP Port 443 & UDP Port 53",
      frontSub: "Welche Protokolle lauschen hier standardmäßig?",
      back: "Port 443 TCP: HTTPS für verschlüsselte Webserver-Zugriffe.\nPort 53 UDP: DNS (Domain Name System) zur Namensauflösung.",
      bestPractice: "Zonenübertragungen (Zone Transfers) oder extrem große DNSSEC-Anfragen von DNS-Servern weichen automatisch auf Port 53 TCP aus. Richte Firewalls dementsprechend ein.",
      commonPitfall: "DNS-Dienste fälschlicherweise in Firewalls nur für UDP freizugeben. Dies blockiert DNSSEC und unvollständige Nameserver-Wiederholungsanfragen."
    },
    {
      id: "f6",
      category: "network",
      categoryLabel: "Netzwerke & Ports",
      front: "OSI-Schicht 3 (Network Layer)",
      frontSub: "Hauptaufgabe, Adressierung & Hardware?",
      back: "Zuständig für das logische Routing und die Segmentgrenzen-Überwindung.\n- Adressierung: IPv4 & IPv6 Paket-Adressen.\n- Typische Hardware: Router und Layer-3-Switches.",
      bestPractice: "Zerschneide flache Netzwerke in dedizierte VLAN-Schichten und verbinde diese nur über kontrollierte Layer-3-Gateways (Firewalls) nach der 'Least Privilege'-Strategie.",
      commonPitfall: "Angenommener Broadcast-Schutz auf Layer 2. Switches isolieren keine Broadcasts sondern leiten sie weiter – erst ein L3-Router segmentiert Broadcast-Domänen völlig."
    },
    {
      id: "f7",
      category: "network",
      categoryLabel: "Netzwerke & Ports",
      front: "Subnetzmaske CIDR /27",
      frontSub: "Wichtige Kennzahlen für die Netzplanung?",
      back: "Dezimalmaske: 255.255.255.224\n- Gesamtzahl IPs: 32 Adressen\n- Netzschritte: Steigen im vierten Oktett in 32er Schritten\n- Nutzkapazität: 30 Hosts (Gesamt minus Netzadresse und Broadcastadresse)",
      bestPractice: "Perfekt dimensionierte Größe für redundante Management-Netze oder Virtualisierungs-Subnetze mit geringem Serveraufkommen.",
      commonPitfall: "Nutzung einer IP mit .31 in diesem Bereich für einen Client – diese ist die reservierte Broadcastadresse und darf nicht vergeben werden."
    },
    {
      id: "f8",
      category: "network",
      categoryLabel: "Netzwerke & Ports",
      front: "VRRP & HSRP",
      frontSub: "Was bedeuten diese Router-Konzepte?",
      back: "Protokolle zur Ausfallsicherheit (Hochverfügbarkeit) von Standard-Gateways. Zwei physische Router agieren gemeinsam über eine geteilte virtuelle IP (VIP). Fällt der Master aus, schwenkt die VIP auf den Backup-Router.",
      bestPractice: "Richte VRRP (offener Standard) statt HSRP (Cisco herstellerspezifisch) ein, wenn du heterogene Netzwerk-Hardware mischst.",
      commonPitfall: "Fehlende Synchronität der Routing-Sicherheitsregeln auf beiden Geräten. Fällt einer aus, sperrt der andere plötzlich unabsichtlich Client-Traffic."
    },
    {
      id: "f9",
      category: "hardware",
      categoryLabel: "Server-Hardware & RZ",
      front: "ECC-Arbeitsspeicher (Error Correcting)",
      frontSub: "Wie funktioniert die Absicherung?",
      back: "Arbeitsspeicher mit zusätzlichem Fehlerkorrekturbit (Hamming-Code). Erkennt und bereinigt 'Single-Bit-Fehler' on-the-fly im fliegenden RAM-Betrieb. Bei seltenen Multi-Bit-Fehlern wird ein geordneter Systemstopp ausgelöst.",
      bestPractice: "In jedem geschäftskritischen Hypervisor (ESXi, Hyper-V) ist ECC-RAM unabdingbare Pflicht, um unbemerkt korrupte Datenbestände zu vermeiden.",
      commonPitfall: "Mischen von ECC RDIMMs (Registered) und UDIMMs (Unbuffered). Dies führt dazu, dass das Host-Mainboard den Start direkt beim Power-On Self-Test (POST) verweigert."
    },
    {
      id: "f10",
      category: "hardware",
      categoryLabel: "Server-Hardware & RZ",
      front: "VFI Klasse (Online/Double-Conversion USV)",
      frontSub: "Welchen Schutz bietet dieser USV-Typ?",
      back: "Voltage and Frequency Independent. Wandelt den ankommenden Wechselstrom in Gleichstrom (Batterieladung) und im gleichen Zug permanent über den Wechselrichter wieder in perfektes AC um.\nWartezeit bei Ausfall: Absolut 0 ms Umschaltzeit.",
      bestPractice: "Verwende die VFI-Klasse für sensible Blade-Chassis und SAN-Systeme. Günstigere VI oder VFD USVs bergen das Risiko von Schaltverzögerungen.",
      commonPitfall: "Eine USV dient nur als Brücke für die Überleitung zu Notstromaggregaten oder zur geordneten Signalisierung per SNMP-Trap an Server zum Shutdown, nicht zum stundenlangen Hostbetrieb."
    },
    {
      id: "f11",
      category: "hardware",
      categoryLabel: "Server-Hardware & RZ",
      front: "Kalt-/Warmgang-Prinzip",
      frontSub: "Zweck im Rechenzentrumsnetz?",
      back: "Anordnung von Serverschränken im RZ. Die Schrank-Vorderseiten zeigen zueinander und atmen kalte Luft aus der Raumklimatisierung ein (Kaltgang). Die warmen Server-Hinterseiten pusten Hitze in den rückwärtigen Warmgang.",
      bestPractice: "Durch bauliche Trennung (Containment / Einhausung des Kaltganges per Plexiglas-Decken) lässt sich die Kühlungseffizienz um über 30% steigern.",
      commonPitfall: "Falsch herum verbaute Einzelsysteme (z.B. Switches mit umgekehrter Lüfterrichtung) drücken Heißluft in den Kaltgang und provozieren Server-Notabschaltungen wegen Überhitzung."
    },
    {
      id: "f12",
      category: "ihk",
      categoryLabel: "IHK Basis- & Projektwissen",
      front: "AGDLP-Prinzip",
      frontSub: "Rollenbasierte NTFS-Rechte im Active Directory",
      back: "Best Practice von Microsoft:\n1. Accounts (Benutzer) kommen in \n2. Global Groups (Rollen, z.B. g_Finanzen)\n3. Domain Local Groups (Berechtigungsgruppe, z.B. dl_Fileserver_Finanzen_Read-Write)\n4. Permissions (NTFS Rechte auf Ressourcen)",
      bestPractice: "Vergib niemals Berechtigungen direkt an einzelne Personen. Ein Mitarbeiterwechsel erfordert so nur ein Ändern der Active-Directory Gruppenmitgliedschaft.",
      commonPitfall: "Zuweisen von Ordner-Sicherheitsberechtigungen an OUs (Organizational Units). OUs dienen nur GPOs und Verwaltungsgrenzen, sie können keine Datei-Zugriffsrechte deklarieren!"
    },
    {
      id: "f13",
      category: "ihk",
      categoryLabel: "IHK Basis- & Projektwissen",
      front: "Amortisationszeit",
      frontSub: "Formel & betriebswirtschaftlicher Sinn",
      back: "Die benötigte Zeit, bis die Kosteneinsparungen oder Gewinne einer Investition die Anschaffungskosten vollständig ausgeglichen haben.\nFormel: Amortisationszeit = Anschaffungskosten / jährlichen Rückfluss.",
      bestPractice: "Ein Muss für wirtschaftliche Kalkulationen im IHK Projektantrag. Prüfer lieben konkrete ROI- und Amortisationszeiträume.",
      commonPitfall: "Ignoranz laufender Betriebskosten beim Vergleich. Vergiss nicht Energiekosten, Lizenzgebühren und Wartungsverträge (OPEX) in die Gesamtinvestitionskosten einzuberechnen."
    },
    {
      id: "f14",
      category: "ihk",
      categoryLabel: "IHK Basis- & Projektwissen",
      front: "Nutzwertanalyse (NWA)",
      frontSub: "Phasen des quantitativen Vergleichs?",
      back: "Wirtschaftliches und technisches Bewertungsverfahren für Make-or-Buy-Entscheidungen:\n1. Kriterien filtern (z.B. Ausfallsicherheit, Lizenzkosten)\n2. Gewichtung verteilen (Summe 100%)\n3. Punkte vergeben (z.B. 1 bis 10)\n4. Gewichteter Nutzwert summieren.",
      bestPractice: "Dokumentiere die Nutzwertanalyse tabellarisch im Anhang deines IHK-Projektes, um die fachliche Logik deiner System-Auswahl nachzuweisen.",
      commonPitfall: "Willkürliche Bewertungspunkte ohne sachliche Definition. Im Fachgespräch fragen Prüfer gern gezielt nach der Herkunft der verteilten Punkte (z.B. Werbewert vs. Messwert)."
    },
    {
      id: "f15",
      category: "linux",
      categoryLabel: "Linux-Befehle & Admins",
      front: "Sticky Bit (chmod +t / chmod 1777)",
      frontSub: "Spezialrecht auf Verzeichnissen",
      back: "Ein erweitertes Berechtigungsbit für geteilte Ablage-Ordner. Gewährleistet, dass Benutzer Dateien innerhalb dieses Ordners nur dann löschen oder umbenennen dürfen, wenn sie selbst der Eigentümer sind.",
      bestPractice: "Bedeutendster Einsatzort ist der globale `/tmp` Ordner des Linux-Systems, in dem jeder User Schreiben muss, aber fremde temporäre Sperrdateien nicht sabotieren darf.",
      commonPitfall: "Verwechseln mit dem SetUID Bit. Das SetUID Bit bewirkt Programmausführung mit Besitzerrechten. Das Sticky Bit steuert Schutz vor böswilliger Dateilöschung."
    },
    {
      id: "f16",
      category: "network",
      categoryLabel: "Netzwerke & Ports",
      front: "DHCP 4-Wege-Handshake (DORA)",
      frontSub: "Wie erfolgt der Phasenablauf?",
      back: "Das standardisierte Zuweisungsverfahren für Netzwerkeinstellungen:\n1. Discover (Client sucht per Broadcast)\n2. Offer (Server bietet IP an)\n3. Request (Client fordert die IP an)\n4. Acknowledge (Server bestätigt IP-Vergabe)",
      bestPractice: "Nutze IP-Reservierungen im DHCP-Server oder statische IPs für kritische Netzwerkgeräte wie Drucker, NAS und Managed Switches, um Verbindungsabbrüche zu verhindern.",
      commonPitfall: "Fehlende DHCP-Relay-Agent Konfiguration bei VLAN-Segmentierung. DHCP Broadcasts können Routergrenzen standardmäßig nicht überwinden."
    }
  ];

  // 2. React state logic with localStorage for user-learned ratings
  const [cards] = useState<Flashcard[]>(initialCards);
  const [activeCategory, setActiveCategory] = useState<FilterCategory>("all");
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [hideMastered, setHideMastered] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<"study" | "list">("study");

  // Track mastered card IDs in localStorage
  const [masteredIds, setMasteredIds] = useState<string[]>(() => {
    const saved = localStorage.getItem("fisi_mastered_cards");
    if (saved) return JSON.parse(saved);
    return [];
  });

  // Track high-difficulty card IDs which the user marked as "Noch nicht gewusst"
  const [failedIds, setFailedIds] = useState<string[]>(() => {
    const saved = localStorage.getItem("fisi_failed_cards");
    if (saved) return JSON.parse(saved);
    return [];
  });

  // Track session stats
  const [sessionStreak, setSessionStreak] = useState<number>(0);
  const [sessionScore, setSessionScore] = useState<number>(0);

  // Sync learned state is saved to client-side localStorage
  useEffect(() => {
    localStorage.setItem("fisi_mastered_cards", JSON.stringify(masteredIds));
  }, [masteredIds]);

  useEffect(() => {
    localStorage.setItem("fisi_failed_cards", JSON.stringify(failedIds));
  }, [failedIds]);

  // Compute filtered cards based on Category tabs & HideMastered checkbox
  const filteredCards = cards.filter((card) => {
    const matchesCategory = activeCategory === "all" || card.category === activeCategory;
    const isAlreadyMastered = masteredIds.includes(card.id);
    if (hideMastered && isAlreadyMastered) return false;
    return matchesCategory;
  });

  // Reset index when filter parameters change to avoid out of bounds
  useEffect(() => {
    setCurrentIndex(0);
    setIsFlipped(false);
  }, [activeCategory, hideMastered]);

  const activeCard = filteredCards[currentIndex];

  const handleNext = () => {
    if (filteredCards.length === 0) return;
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % filteredCards.length);
    }, 150);
  };

  const handlePrev = () => {
    if (filteredCards.length === 0) return;
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + filteredCards.length) % filteredCards.length);
    }, 150);
  };

  const handleSelfAssess = (rating: "easy" | "medium" | "hard") => {
    if (!activeCard) return;

    if (rating === "easy") {
      // Mark as mastered
      if (!masteredIds.includes(activeCard.id)) {
        setMasteredIds((prev) => [...prev, activeCard.id]);
        onXPAwarded(5); // +5 XP reward for mastering a card
        setSessionScore((prev) => prev + 1);
      }
      // Remove from failed if it was there
      setFailedIds((prev) => prev.filter((id) => id !== activeCard.id));
      setSessionStreak((prev) => prev + 1);
    } else if (rating === "hard") {
      // Mark as failed/tough
      if (!failedIds.includes(activeCard.id)) {
        setFailedIds((prev) => [...prev, activeCard.id]);
      }
      // Remove from mastered if it was there
      setMasteredIds((prev) => prev.filter((id) => id !== activeCard.id));
      setSessionStreak(0); // break streak
    } else {
      // Medium / Partially learned
      setSessionStreak((prev) => prev + 1);
    }

    // Go to next card automatically after a short delay
    setTimeout(() => {
      if (filteredCards.length <= 1) {
        setIsFlipped(false);
      } else {
        handleNext();
      }
    }, 400);
  };

  const handleResetProgress = () => {
    if (window.confirm("Möchtest du deinen Lernstatus für alle Karteikarten zurücksetzen?")) {
      setMasteredIds([]);
      setFailedIds([]);
      setSessionStreak(0);
      setSessionScore(0);
      setCurrentIndex(0);
      setIsFlipped(false);
    }
  };

  // Helper icons for categories inside system
  const getCategoryIcon = (cat: string) => {
    switch (cat) {
      case "linux":
        return <Terminal className="w-4 h-4 text-emerald-400" />;
      case "network":
        return <Network className="w-4 h-4 text-blue-400" />;
      case "hardware":
        return <Server className="w-4 h-4 text-amber-400" />;
      case "ihk":
        return <FileText className="w-4 h-4 text-purple-400" />;
      default:
        return <Layers className="w-4 h-4 text-slate-400" />;
    }
  };

  return (
    <div id="flashcards-root-wrapper" className="space-y-6 max-w-6xl mx-auto pb-10">
      
      {/* Information Header Area Card */}
      <div id="flashcards-header" className="bg-[#1e293b] border border-slate-700 rounded-xl p-5 shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/5 rounded-full blur-2xl" />
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-1.5 bg-blue-600/20 text-blue-400 rounded-lg">
                <Layers className="w-5 h-5 shrink-0" />
              </span>
              <h2 className="text-lg font-bold text-slate-100 font-sans tracking-tight">
                FISI Karteikarten-Trainer
              </h2>
            </div>
            <p className="text-xs text-slate-400 mt-2 max-w-2xl leading-relaxed">
              Perfektioniere dein Kernwissen für die IHK-Abschlussprüfung und den Arbeitsalltag. 
              Lies die Vorderseite, dreh die Karte um und bewerte dich selbst. Jede gemeisterte Karte bringt dein Wissen voran und belohnt dich mit <strong className="text-emerald-400">+5 XP</strong>!
            </p>
          </div>

          {/* Mini Dashboard of statistics */}
          <div className="flex flex-wrap items-center gap-3 bg-[#121926]/80 p-3 rounded-lg border border-slate-700/60 font-mono text-xs">
            <div className="text-center px-2 border-r border-slate-700">
              <span className="block text-[10px] text-slate-500 font-bold uppercase">Gelernt</span>
              <span className="text-emerald-400 font-bold text-sm">
                {masteredIds.length}/{cards.length}
              </span>
            </div>
            <div className="text-center px-2 border-r border-slate-700">
              <span className="block text-[10px] text-slate-500 font-bold uppercase">Schwierig</span>
              <span className="text-red-400 font-bold text-sm">{failedIds.length}</span>
            </div>
            <div className="text-center px-2">
              <span className="block text-[10px] text-slate-500 font-bold uppercase">Streak</span>
              <span className="text-amber-400 font-bold text-sm flex items-center justify-center gap-0.5">
                🔥 {sessionStreak}
              </span>
            </div>
          </div>
        </div>

        {/* View mode toggle with study options */}
        <div className="mt-4 pt-3 border-t border-slate-700/60 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-1">
            <button
              onClick={() => setViewMode("study")}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-colors flex items-center gap-1.5 cursor-pointer ${
                viewMode === "study"
                  ? "bg-blue-600/20 text-blue-400 border border-blue-500/30"
                  : "bg-slate-800 text-slate-400 hover:text-slate-200"
              }`}
            >
              <Zap className="w-3.5 h-3.5" />
              <span>Lern-Modus (3D Flip)</span>
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-colors flex items-center gap-1.5 cursor-pointer ${
                viewMode === "list"
                  ? "bg-blue-600/20 text-blue-400 border border-blue-500/30"
                  : "bg-slate-800 text-slate-400 hover:text-slate-200"
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Nachschlagewerk (Liste)</span>
            </button>
          </div>

          <div className="flex items-center gap-3">
            <label className="flex items-center gap-1.5 text-slate-300 font-medium cursor-pointer select-none">
              <input
                type="checkbox"
                checked={hideMastered}
                onChange={(e) => setHideMastered(e.target.checked)}
                className="rounded bg-[#121926] border-slate-750 text-blue-500 focus:ring-0 w-3.5 h-3.5 cursor-pointer"
              />
              <span className="text-[11px]">Bereits gekonnte Karten ausblenden</span>
            </label>

            <button
              onClick={handleResetProgress}
              className="text-slate-550 hover:text-red-400 transition-colors flex items-center gap-1 cursor-pointer font-semibold py-1 px-2 border border-transparent hover:border-slate-700 rounded-lg text-[10px]"
              title="Lernfortschritt zurücksetzen"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset</span>
            </button>
          </div>
        </div>
      </div>

      {/* Category selector pills */}
      <div id="category-selector" className="flex items-center gap-2 overflow-x-auto pb-1 select-none scrollbar-thin">
        {[
          { id: "all", label: "Alle Fachbereiche" },
          { id: "linux", label: "Linux-Befehle" },
          { id: "network", label: "Netzwerke & Ports" },
          { id: "hardware", label: "Server-Hardware" },
          { id: "ihk", label: "IHK Basiswissen" }
        ].map((cat) => {
          const isSelected = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id as FilterCategory)}
              className={`text-xs py-1.5 px-3.5 rounded-full font-semibold border transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                isSelected
                  ? "bg-blue-600 text-white border-blue-500 shadow-md shadow-blue-600/10"
                  : "bg-[#1e293b] border-slate-700 text-slate-300 hover:bg-[#1e293b]/80 hover:border-slate-600"
              }`}
            >
              {getCategoryIcon(cat.id)}
              <span>{cat.label}</span>
            </button>
          );
        })}
      </div>

      {/* RENDER MODE 1: STUDY SLIDE CARDS */}
      {viewMode === "study" ? (
        <div id="study-panel" className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          
          {/* Main Flashcard interface columns */}
          <div className="lg:col-span-2 space-y-4">
            
            {filteredCards.length > 0 && activeCard ? (
              <div className="space-y-5">
                {/* Information about active index */}
                <div className="flex items-center justify-between text-xs text-slate-400 px-1 font-mono">
                  <span>Karte {currentIndex + 1} von {filteredCards.length}</span>
                  <div className="flex items-center gap-2">
                    {masteredIds.includes(activeCard.id) && (
                      <span className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-full text-[10px] flex items-center gap-1">
                        <BookmarkCheck className="w-3 h-3" /> Gelernt
                      </span>
                    )}
                    {failedIds.includes(activeCard.id) && (
                      <span className="bg-red-500/10 border border-red-500/20 text-red-400 px-2 py-0.5 rounded-full text-[10px] flex items-center gap-1">
                        <HelpCircle className="w-3 h-3" /> Markiert als schwierig
                      </span>
                    )}
                  </div>
                </div>

                {/* 3D Filp interactive card body */}
                <div 
                  className="relative h-80 w-full cursor-pointer group"
                  onClick={() => setIsFlipped(!isFlipped)}
                  style={{ perspective: "1500px" }}
                >
                  <motion.div 
                    className="absolute inset-0 w-full h-full rounded-2xl transition-all duration-300"
                    style={{ transformStyle: "preserve-3d" }}
                    animate={{ rotateY: isFlipped ? 180 : 0 }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                  >
                    
                    {/* CARD FRONT SIDE PANEL */}
                    <div 
                      className="absolute inset-0 h-full w-full bg-gradient-to-br from-[#1e293b] to-[#151f32] border-2 border-slate-700 hover:border-blue-500/50 rounded-2xl p-6 flex flex-col justify-between shadow-2xl overflow-hidden select-none"
                      style={{ backfaceVisibility: "hidden" }}
                    >
                      {/* Grid background effect */}
                      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:24px_24px] opacity-10" />
                      
                      {/* Top info and category badge */}
                      <div className="flex items-center justify-between relative z-10">
                        <span className="text-[10px] font-bold tracking-wider font-mono uppercase bg-slate-850 border border-slate-700/60 text-slate-400 px-2 py-1 rounded">
                          {activeCard.categoryLabel}
                        </span>
                        <span className="text-slate-500 text-xs font-mono font-bold flex items-center gap-1">
                          <Eye className="w-3.5 h-3.5" /> Klicke zum Umdrehen
                        </span>
                      </div>

                      {/* Front core statement */}
                      <div className="my-auto text-center relative z-10 py-4 px-2">
                        <h3 className="text-2xl font-extrabold tracking-tight text-white mb-2 leading-snug break-words">
                          {activeCard.front}
                        </h3>
                        {activeCard.frontSub && (
                          <p className="text-sm text-blue-400 font-medium tracking-tight">
                            {activeCard.frontSub}
                          </p>
                        )}
                      </div>

                      {/* Card bottom tip for beginners */}
                      <div className="mt-auto border-t border-slate-800 pt-3 relative z-10 flex items-center justify-center text-slate-500 text-[11px] font-semibold gap-1">
                        Hier klicken, um die Karteikopp-Ebene umzublättern
                      </div>
                    </div>

                    {/* CARD BACK SIDE PANEL */}
                    <div 
                      className="absolute inset-0 h-full w-full bg-gradient-to-br from-[#1b273b] to-[#121927] border-2 border-blue-500/50 rounded-2xl p-6 flex flex-col justify-between shadow-2xl overflow-y-auto"
                      style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
                    >
                      {/* Top Header */}
                      <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-3">
                        <span className="text-[10px] font-bold font-mono uppercase bg-blue-950/40 border border-blue-800/40 text-blue-400 px-2 py-1 rounded">
                          {activeCard.categoryLabel}
                        </span>
                        <span className="text-blue-500 font-bold text-xs">Antwort & Details</span>
                      </div>

                      {/* Explanation content wrapper */}
                      <div className="space-y-3 flex-1 text-slate-200">
                        <div>
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">Erklärung</span>
                          <p className="text-xs leading-relaxed whitespace-pre-wrap mt-0.5 mt-1 font-sans text-slate-300">
                            {activeCard.back}
                          </p>
                        </div>

                        {activeCard.bestPractice && (
                          <div className="p-2 border-l-2 border-emerald-500 bg-emerald-500/5 rounded">
                            <span className="text-[9px] font-bold text-emerald-400 uppercase tracking-wider block font-mono">Best Practice aus der Praxis:</span>
                            <p className="text-[11px] text-slate-300 mt-0.5 leading-normal">
                              {activeCard.bestPractice}
                            </p>
                          </div>
                        )}

                        {activeCard.commonPitfall && (
                          <div className="p-2 border-l-2 border-rose-500 bg-rose-500/5 rounded">
                            <span className="text-[9px] font-bold text-rose-400 uppercase tracking-wider block font-mono">Häufiger Fehler / IHK-Falle:</span>
                            <p className="text-[11px] text-slate-400 mt-0.5 leading-normal italic">
                              {activeCard.commonPitfall}
                            </p>
                          </div>
                        )}
                      </div>

                      <div className="mt-3 border-t border-slate-800/80 pt-2 flex items-center justify-center text-slate-500 text-[10px] font-mono">
                        Klicke auf die Karte, um wieder die Frage anzuzeigen
                      </div>
                    </div>

                  </motion.div>
                </div>

                {/* Left/Right manual slide navigation buttons & self assess controls */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                  
                  {/* Sliding buttons */}
                  <div className="flex items-center justify-center gap-2">
                    <button
                      onClick={(e) => { e.stopPropagation(); handlePrev(); }}
                      className="p-3 rounded-xl bg-slate-850 hover:bg-slate-800 border border-slate-750 text-slate-300 hover:text-white transition-colors cursor-pointer flex items-center justify-center"
                      title="Vorherige Karte"
                    >
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); handleNext(); }}
                      className="p-3 rounded-xl bg-slate-850 hover:bg-slate-800 border border-slate-750 text-slate-300 hover:text-white transition-colors cursor-pointer flex items-center justify-center"
                      title="Nächste Karte"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <span className="text-xs text-slate-500 font-mono font-bold">Lernfortschritt durch Bewertung eintragen:</span>
                  </div>

                  {/* Self-Assessment rating buttons - ONLY clickable if user has flipped or knows the rule */}
                  <div className="flex items-center gap-2 flex-1 justify-end">
                    <button
                      onClick={(e) => { e.stopPropagation(); handleSelfAssess("hard"); }}
                      className="flex-1 sm:flex-initial text-xs bg-red-650 hover:bg-red-600 active:scale-95 border border-red-800/30 text-red-200 py-2.5 px-3 rounded-xl font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow"
                    >
                      <XCircle className="w-4 h-4 shrink-0" />
                      <span>Nicht gewusst</span>
                    </button>
                    
                    <button
                      onClick={(e) => { e.stopPropagation(); handleSelfAssess("medium"); }}
                      className="flex-1 sm:flex-initial text-xs bg-slate-800 hover:bg-slate-750 active:scale-95 border border-slate-700 text-slate-350 py-2.5 px-3 rounded-xl font-bold transition-all cursor-pointer flex items-center justify-center gap-1"
                    >
                      <HelpCircle className="w-4 h-4 text-amber-400 shrink-0" />
                      <span>Teilweise</span>
                    </button>

                    <button
                      onClick={(e) => { e.stopPropagation(); handleSelfAssess("easy"); }}
                      className="flex-1 sm:flex-initial text-xs bg-emerald-650 hover:bg-emerald-600 active:scale-95 border border-emerald-800/30 text-white py-2.5 px-4 rounded-xl font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-md shadow-emerald-500/5 animate-pulse-slow"
                    >
                      <CheckCircle className="w-4 h-4 shrink-0" />
                      <span>Sicher gewusst (+5 XP)</span>
                    </button>
                  </div>

                </div>

              </div>
            ) : (
              <div className="text-center bg-[#1e293b] border border-slate-700 py-16 px-10 rounded-2xl text-slate-400 space-y-3">
                <BookmarkCheck className="w-12 h-12 text-slate-600 mx-auto" />
                <h4 className="text-base font-bold text-slate-350">Keine weiteren Karteikarten in diesem Bereich!</h4>
                <p className="text-xs text-slate-500 max-w-md mx-auto">
                  Du hast alle selektierten Karten für diesen Bereich erfolgreich gemeistert oder es existiert kein Eintrag. Ändere die Filter-Tabs oder setze deine Übungen zurück!
                </p>
                <button
                  onClick={() => {
                    setHideMastered(false);
                    setActiveCategory("all");
                  }}
                  className="mt-2 text-xs bg-blue-600 hover:bg-blue-500 text-white font-bold py-1.5 px-4 rounded transition-colors"
                >
                  Alle Filter zurücksetzen
                </button>
              </div>
            )}
          </div>

          {/* Right Information Sidebar - Quick Cheats & Learning Tips */}
          <div className="space-y-4">
            <div className="bg-[#1e293b] border border-slate-700 rounded-xl p-4 shadow space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-widest font-mono text-blue-400 flex items-center gap-1">
                <Award className="w-4 h-4 text-yellow-500" />
                Dozenten-Memo für die Prüfung
              </h4>
              <ul className="text-[11px] text-slate-350 space-y-2.5 list-disc list-inside leading-relaxed">
                <li>
                  <strong className="text-slate-200">Systematik schlägt Auswendiglernen:</strong> Verstehe die binären Grundlagen hinter <code className="text-blue-400 font-mono">chmod</code> und den IP-Oktetten.
                </li>
                <li>
                  <strong className="text-slate-200">Schlüsselwörter:</strong> In der IHK-Klausur wird detailreicher Aufbau von DHCP, DNS, VLAN, GPOs und Backup-Probanden scharf bewertet.
                </li>
                <li>
                  <strong className="text-slate-200">Selbstbewertung:</strong> Sei ehrlich beim Selbsteinschätzen! Wiederhole Karten, die du mit "Teilweise" bewertet hast, bis du die Theorie im Schlaf erklären kannst.
                </li>
              </ul>
            </div>

            <div className="bg-[#1e293b] border border-slate-700 rounded-xl p-4 shadow">
              <h4 className="text-xs font-bold uppercase tracking-widest font-mono text-slate-450 mb-2">Lernfortschritt Statistiken</h4>
              <div className="space-y-2 text-xs font-mono">
                <div className="flex justify-between items-center text-slate-400">
                  <span>Gesamtabgeschlossen:</span>
                  <span className="text-emerald-400 font-bold">{Math.round((masteredIds.length / cards.length) * 100)}%</span>
                </div>
                <div className="w-full bg-[#121926] h-2 rounded-full overflow-hidden border border-slate-800">
                  <div 
                    className="bg-emerald-500 h-full rounded-full transition-all duration-500" 
                    style={{ width: `${(masteredIds.length / cards.length) * 100}%` }}
                  />
                </div>
                <div className="pt-2 text-[10px] text-slate-500 leading-normal">
                  Gewusste Karten werden aus dem Lernstapel entfernt, sobald der Schalter &bdquo;Bereits gekonnte Karten ausblenden&ldquo; aktiviert ist.
                </div>
              </div>
            </div>
          </div>

        </div>
      ) : (
        
        // RENDER MODE 2: GLOSSARY LIST TABULAR CHEAT SHEET
        <div id="cheatsheet-list" className="bg-[#1e293b] border border-slate-700 rounded-xl p-5 shadow-xl">
          <div className="flex items-center justify-between border-b border-slate-700 pb-3 mb-4">
            <h3 className="text-sm font-bold text-slate-200">
              Umfangreiches FISI Nachschlagewerk
            </h3>
            <span className="text-xs text-slate-400 font-mono">{filteredCards.length} Einträge vorhanden</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredCards.map((card) => {
              const isMastered = masteredIds.includes(card.id);
              const isFailed = failedIds.includes(card.id);
              return (
                <div 
                  key={card.id}
                  className={`p-4 border rounded-xl text-left transition-all ${
                    isMastered 
                      ? "bg-emerald-950/20 border-emerald-800/40" 
                      : isFailed
                      ? "bg-rose-950/20 border-rose-800/40"
                      : "bg-[#121926]/60 border-slate-750"
                  }`}
                >
                  <div className="flex justify-between items-start gap-2">
                    <span className="text-[9px] font-mono uppercase font-bold text-slate-440 bg-slate-850 px-2 py-0.5 rounded border border-slate-800">
                      {card.categoryLabel}
                    </span>
                    <div className="flex gap-1.5">
                      {isMastered && (
                        <span className="text-[8px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-1.5 py-0.5 rounded font-mono">
                          Gelernt
                        </span>
                      )}
                      {isFailed && (
                        <span className="text-[8px] bg-red-500/10 text-red-400 border border-red-500/20 px-1.5 py-0.5 rounded font-mono">
                          Schwierig
                        </span>
                      )}
                    </div>
                  </div>

                  <h4 className="text-sm font-extrabold text-blue-400 mt-2 font-mono">
                    {card.front}
                  </h4>
                  {card.frontSub && (
                    <p className="text-[10px] text-slate-450 italic">{card.frontSub}</p>
                  )}

                  <p className="text-xs text-slate-300 mt-2 whitespace-pre-wrap leading-relaxed border-t border-slate-800 pt-2">
                    {card.back}
                  </p>

                  {card.bestPractice && (
                    <div className="mt-2.5 pt-2 border-t border-slate-800 text-[10px] text-emerald-400/90 leading-normal">
                      <strong className="block text-[8px] font-mono uppercase tracking-wider text-emerald-500">Praxis-Tipp:</strong>
                      {card.bestPractice}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

    </div>
  );
}
