/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { TopicModule, ExerciseType } from "../types";

export const defaultModules: TopicModule[] = [
  {
    id: "m1-basic-it",
    title: "1. Grundlagen & Basiswissen",
    description: "Grundlegende IT-Strukturen, Zahlensysteme, Bit & Byte und Grundlagen der FISI-Berufsausbildung.",
    icon: "BookOpen",
    lessons: [
      {
        id: "intro-fisi",
        title: "Einführung in die Systemintegration",
        description: "Die Rolle des Fachinformatikers für Systemintegration in modernen Unternehmen.",
        contentMarkdown: `### Fachinformatiker für Systemintegration (FISI)

Als Fachinformatiker für Systemintegration planst, installierst und konfigurierst du komplexe IT-Systeme. Dazu gehören Client-Server-Architekturen, Netzwerkkomponenten, Sicherheitslösungen und Cloud-Kapazitäten.

---

### Tiefergehende technische Erklärungen

#### 1. Zahlensysteme & Binärarithmetik (IHK-Kernthema)
Im RZ-Betrieb und beim Subnetting arbeitest du ständig mit verschiedenen Zahlensystemen:
- **Dezimal (Basis 10):** Standardmäßige Alltagsdarstellung von Zahlen (Symbole: 0-9).
- **Binär (Basis 2):** Die Arbeitsweise der Prozessoren und Netzwerkmasken (Bits \`0\` und \`1\`). Subnetting und Routing-Vorgänge basieren vollständig auf Logikgattern und Binärberechnungen im Kernel.
- **Hexadezimal (Basis 16):** Zur kompakten Darstellung großer Binärzahlen, wie IPv6-Adressen (z.B. \`2001:0db8::0001\`) oder physischer MAC-Adressen (\`00:1A:2B:3C:4D:5E\`). Ein Hex-Zeichen repräsentiert genau **4 Bits (Nibble / Half-Byte)**.

#### 2. Speichergrößen: Dezimal vs. Binär (SI- vs. IEC-Muster)
- **SI-Präfixe (Dezimal, Basis 10):** Kilobyte (KB, $10^3 = 1000$ Byte), Megabyte (MB, $10^6$ Byte), Gigabyte (GB, $10^9$ Byte). Überwiegend genutzt von Festplattenherstellern und Marketingabteilungen.
- **IEC-Präfixe (Binär, Basis 2):** Kibibyte (KiB, $2^{10} = 1024$ Byte), Mebibyte (MiB, $2^{20}$ Byte), Gibibyte (GiB, $2^{30}$ Byte). Genutzt von Betriebssystemen wie Windows und Linux für die Adressierung von Arbeitsspeicher- und Cache-Zellen.

#### 3. Das EVA-Prinzip & Von-Neumann-Architektur
Sämtliche Datenverarbeitung im Computer folgt dem Prinzip: **E**ingabe $\rightarrow$ **V**erarbeitung $\rightarrow$ **A**usgabe.
- **Eingabe:** Schnittstellen wie Tastatur, Maus oder ankommende Netzwerk-Frames.
- **Verarbeitung:** Hauptprozessor (CPU/ALU), Register und Arbeitsspeicher (RAM).
- **Ausgabe:** Grafikkarten, Schnittstellen, Display oder abgehende Netzwerkpakete.
- **Von-Neumann-Architektur:** Ein Referenzmodell, bei dem sich Programmdaten und flüchtiger Programmcode denselben physischen Hauptspeicher sowie Daten- und Adressbusse teilen (führt zum klassischen *Von-Neumann-Flaschenhals* beim Bus-Transfer).

---

### Best Practices aus der Praxis

1. **Präzise Dokumentation:** Jede Anpassung an einer Host-Infrastruktur muss im Asset-Management eingetragen werden. Unvollständige Aufzeichnungen kosten kostbare Zeit bei kritischen Ausfällen.
2. **Klares Kapazitätsmanagement:** Beachte bei Speicherplatzprognosen den Unterschied zwischen binärer Auswertung des Dateisystems (GiB) und der dezimalen physischen Spezifikation (GB) von Storage-Systemen und SANs.

---

### Häufige Fehlerquellen & IHK-Stolpersteine

- ⚠️ **Mischung von Einheiten:** In Prüfungen führt das Verwechseln von Mega**bit** (Mbit/s für Datenübertragungsraten) und Mega**byte** (MB für Dateigrößen) zu drastischen Punktabzügen (Faktor 8!).
- ⚠️ **Kompression und Overhead:** Bei Pakettransporten muss einkalkuliert werden, ob ein Kompressionsfaktor vorliegt oder ob Datenpakete durch Netzwerk-Protokoll-Overheads (z.B. Ethernet- und TCP-Header) vergrößert werden.`,
        exercises: [
          {
            id: "m1-ex1",
            title: "Kernkompetenzen FISI",
            type: ExerciseType.MULTIPLE_CHOICE,
            xpReward: 15,
            multipleChoice: {
              question: "Welches der folgenden Themen gehört typischerweise zu den Kernaufgaben eines Systemintegrators?",
              options: [
                "Entwicklung von komplexen 3D-Spielen mit C++",
                "Planung, Konfiguration und Härtung von Netzwerk- und Server-Infrastrukturen",
                "Erstellung von Grafikdesigns und Marketing-Kampagnen",
                "Ausschließliche Hardware-Reparatur von Client-Monitoren"
              ],
              correctAnswerIndex: 1,
              explanation: "Fachinformatiker für Systemintegration fokussieren sich auf Netzwerke, Betriebssysteme, Virtualisierung, Serverdienste und IT-Inicherheit."
            }
          }
        ]
      }
    ]
  },
  {
    id: "m2-office",
    title: "2. Anwendungen mit MS Office",
    description: "Tabellenkalkulation, Präsentation, Terminplanung und administrative Organisation im IT-Umfeld.",
    icon: "FileText",
    lessons: [
      {
        id: "office-planning",
        title: "Excel als Planungs- und Kalkulationswerkzeug",
        description: "Effiziente Datenaufbereitung und Kostenkalkulation für IHK-Projekte mit MS Excel.",
        contentMarkdown: `### Datenanalyse und Kostenplanung mit Excel

Im IT-Einkauf und bei IT-Projekten ist Microsoft Excel (oder vergleichbare Tools) das Standardwerkzeug zur kaufmännischen, zeitlichen und administrativen Projektsteuerung im IT-Betrieb.

---

### Tiefergehende technische Erklärungen

#### 1. Komplexe Tabellenkalkulation in der Praxis
Für die Ausbildungsprüfung und Projektplanung musst du Kostenmodelle sicher aufbauen:
- **Daten-Aggregation:** \`SUMME(Bereich)\` aggregiert Beschaffungskosten für Hardware und Lizenzen.
- **Schnittstellen / SVERWEIS & XVERWEIS:** \`=XVERWEIS(Suchkriterium; Suchmatrix; Rückgabematrix)\` wird verwendet, um z.B. Artikelnummern in Preistabellen auszuwerten. Dies ersetzt den unflexiblen \`SVERWEIS\`.
- **Bedingte Kalkulation:** \`=WENN(Prüfung; Wert_wenn_wahr; Wert_wenn_falsch)\` erlaubt dynamische Pfade wie Mengenrabatte oder Frachtkostenstaffeln.
- **Wirtschaftlichkeit / Amortisation:** Hilft bei der *Make-or-Buy-Analyse* (Vergleich von In-House-Kosten und Cloud-Dienstleistern auf 3 oder 5 Jahre).

#### 2. Word & Dokumentgestaltung (DIN 5008)
Administratoren erstellen Angebote, Pflichtenhefte, Serviceverträge und Berichte.
- **DIN 5008:** Regelt die Schreib- und Gestaltungsregeln für Textverarbeitung (z.B. Seitenränder, Adressblock-Positionierung bei Fensterumschlägen, Postvermerke).
- **Formatvorlagen:** Konsistente Nutzung von Überschriftenstufen (H1, H2, H3), um dynamische, selbsterneuernde Inhaltsverzeichnisse anlegen zu können. Unverzichtbar für IHK-Projektberichte.

#### 3. PowerPoint für das IHK-Fachgespräch
Das Abschlussprojekt wird vor dem Prüfungsausschuss präsentiert (meist 15 Minuten Vortrag + 15 Minuten Fragen).
- **Foliegestaltung:** Keine Textwüsten! 10-20% Textfolien-Anteil, Rest Grafiken, logische Ablaufdiagramme, Projekt-Netzpläne, Tabellen und Soll-Ist-Vergleiche. Reduzierte Foliensets (z.B. max. 10-12 Inhaltsfolien für ein 15-minütiges Gespräch).

---

### Best Practices aus der Praxis

1. **Absolute Zellbezüge verwenden:** Verwende bei Festwerten (wie Mehrwertsteuer oder Stundensätzen) das \`$\`-Zeichen (z.B. \`$C$4\`), um absolute Zellreferenzen zu erzwingen, die sich beim Kopieren von Zeilen nicht verschieben.
2. **Versionskontrolle von Berichten:** Speichere Pflichtenhefte oder Projektdokumentationen in revisionssicheren Verzeichnissen (z.B. SharePoint mit Co-Authoring) anstatt unübersichtlicher Dateinamen wie \`Doku_v2_final_final.docx\`.

---

### Häufige Fehlerquellen & IHK-Stolpersteine

- ⚠️ **Zirkelbezüge blockieren Formeln:** Excel meldet einen Zirkelbezug, wenn eine Formel direkt oder indirekt auf die eigene Zelle referenziert. Dies verhindert jede weitere automatische Neuberechnung des Arbeitsblatts.
- ⚠️ **Schriftart-Verlust bei Präsentationen:** Nutzt du auf deinem Arbeits-Notebook exotische Schriftarten, werden diese auf dem Beamer-Rechner des Prüfungsausschusses oft durch Standardfehler-Schriften (wie Times New Roman) ersetzt. **Best Practice:** Schrifteinbettung in PowerPoint aktivieren oder als PDF exportieren.`,
        exercises: [
          {
            id: "m2-ex1",
            title: "Absolute Zellbezüge",
            type: ExerciseType.MULTIPLE_CHOICE,
            xpReward: 15,
            multipleChoice: {
              question: "Wie wird ein absoluter Zellbezug in Excel dargestellt, der sich beim Kopieren der Formel nicht verändern darf?",
              options: [
                "A1",
                "#A1",
                "$A$1",
                "&A&1"
              ],
              correctAnswerIndex: 2,
              explanation: "$A$1 fixiert sowohl die Spalte als auch die Zeile der referenzierten Zelle."
            }
          }
        ]
      }
    ]
  },
  {
    id: "m3-hardware",
    title: "3. IT-Hardware, Energie und Grundlagen",
    description: "Prozessoren, Chipsätze, Speichertechnologien, USVs und Redundanzkonzepte im Serverraum.",
    icon: "Network",
    lessons: [
      {
        id: "hardware-components",
        title: "Server-Hardware & Energieeffizienz",
        description: "Verständnis von CPU-Architekturen, RAM-Typen und unterbrechungsfreien Stromversorgungen (USV).",
        contentMarkdown: `### Enterprise Hardware & Rechenzentrums-Energie

Server-Hardware unterscheidet sich signifikant von Consumer-PCs durch erhöhte Zuverlässigkeit (Redundanz), Virtualisierungsunterstützung und kontinuierliche Betriebszeiten. In professionellen Rechenzentren (RZs) wird jede Komponente auf maximale Ausfallsicherheit ausgelegt.

---

### Tiefergehende technische Erklärungen

#### 1. Server-CPUs & Leistungsaufnahme
Intel Xeon und AMD EPYC Architekturen dominieren Enterprise-Server. Wichtige CPU-Eigenschaften für Systemintegratoren sind:
- **Kerne vs. Threads (Symmetric Multithreading - SMT):** Ermöglicht die parallele Ausführung virtueller Maschinen (VMs).
- **TDP (Thermal Design Power):** Gibt die maximale thermische Verlustleistung in Watt an, die das Kühlsystem ableiten muss. Sie dient als Grundlage für die Klimatisierungsplanung im Serverraum.
- **Virtualisierungstechnologien (Intel VT-x / AMD-V):** Spezielle CPU-Instruktionen, ohne die moderne Hypervisor (Hyper-V, KVM, ESXi) VMs nicht performant ausführen könnten.

#### 2. Arbeitsspeicher (ECC RAM & Speichermodi)
- **ECC (Error Correcting Code):** Verwendet einen Hamming-Code, um Bitfehler (Single-Bit Errors) im Hauptspeicher on-the-fly zu korrigieren und Multi-Bit-Fehler (Multi-Bit Errors) zu erkennen (führt zum kontrollierten Systemstopp, um Datenkorruption zu vermeiden). Ursachen für solche Bitüberläufe (Soft Errors) sind kosmische Strahlung oder elektromagnetische Störungen.
- **Registered (RDIMM) vs. Unbuffered (UDIMM):** RDIMMs verfügen über ein Register, das die Adress- und Steuerleitungen puffert. Das entlastet den Speichercontroller der CPU und erlaubt die Bestückung mit deutlich größeren RAM-Kapazitäten.

#### 3. Unterbrechungsfreie Stromversorgung (USV / UPS)
Drei standardisierte Topologien sichern die Stromversorgung:
- **Klasse 3: Offline / Standby (VFD - Voltage and Frequency Dependent):** Schützt nur vor vollständigem Netzausfall. Bei Stromausfall schaltet ein mechanischer Switch auf Batteriebetrieb um. **Umschaltzeit:** ca. 4 bis 10 ms.
- **Klasse 2: Line-Interactive (VI - Voltage Independent):** Schützt zusätzlich vor Unter- und Überspannungen mittels Autotransformator (AVR). **Umschaltzeit:** ca. 2 bis 4 ms.
- **Klasse 1: Online / Double Conversion (VFI - Voltage and Frequency Independent):** Die sauberste Technologie. Der Netzstrom wird permanent von Wechselstrom (AC) in Gleichstrom (DC) gerichtet, und anschließend über den internen Wechselrichter wieder in präzisen Sinus-Wechselstrom (AC) gewandelt. Es gibt **keine Umschaltzeit (0 ms)** bei einem Stromausfall, da die Verbraucher permanent über den Wechselrichter versorgt werden.

---

### Best Practices aus der Praxis

1. **Redundante Stromnetze (A- und B-Feed):** Jedes Enterprise-Hostsystem sollte mit mindestens zwei Netzteilen (Hot-Swap) ausgestattet sein. Netzteil 1 wird an USV-Schiene A (z.B. Online-USV) angeschlossen, Netzteil 2 an Schiene B (oder direkt an den Hausstrom/Netzbetreiber), um einen Ausfall einer einzelnen USV abzufedern.
2. **Klimatisierung & Kalt-/Warmgang-Prinzip:** Racks werden wechselseitig aufgestellt. Die Vorderseiten saugen kalte Luft an (Kaltgang), während die warmen Rückseiten die Luft in den Warmgang abblasen. Dies reduziert die benötigte Kühlleistung um bis zu 30%.
3. **Automatisierter Server-Shutdown (USV-Signalisierung):** Eine USV dient nicht dazu, stundenlangen Stromausfall zu überbrücken, sondern die Zeit bis zum Anlaufen des Notstromaggregats (NEA) zu halten ODER angebundene Server über ein Management-Netzwerk (z.B. per SNMP-Trap) zu benachrichtigen, damit diese ihre VMs geordnet herunterfahren (Graceful Shutdown) ehe die Batterie erschöpft ist.

---

### Häufige Fehlerquellen & IHK-Stolpersteine

- ⚠️ **Mischen von RAM-Modulen:** Das Mischen von RDIMMs und UDIMMs oder unterschiedlichen Taktfrequenzen auf demselben Mainboard führt zu Instabilitäten oder Verweigerung des POST (Power-On Self-Test).
- ⚠️ **Überlastung von Offline-/Line-Interactive-USVs bei Schaltnetzteilen:** Moderne Server nutzen Netzteile mit aktiver PFC (Power Factor Correction). Fällt der Strom aus, erzeugen billige USVs eine Rechteck- oder Trapezwelle anstelle einer reinen Sinuswelle. Dies kann zum sofortigen Sicherheits-Shutdown des Server-Netzteils führen.
- ⚠️ **Vernachlässigung der Netto-Laufzeit (Autonomiezeit):** Die Kapazität einer USV sinkt über ihre Lebensdauer (Degradation der Batteriezellen). Planungsfehler entstehen, wenn Berechnungen auf Laborwerten basieren und Alterungsfaktoren (meist 10-20% Kapazitätsverlust) ignoriert werden.`,
        exercises: [
          {
            id: "m3-ex1",
            title: "USV-Typen bestimmen",
            type: ExerciseType.MULTIPLE_CHOICE,
            xpReward: 20,
            multipleChoice: {
              question: "Welcher USV-Typ bietet die höchste Schutzstufe und hat keinerlei Umschaltzeit bei Stromausfall?",
              options: [
                "Offline-USV",
                "Line-Interactive-USV",
                "Online-USV (Double Conversion)",
                "Bypass-USV"
              ],
              correctAnswerIndex: 2,
              explanation: "Online-USVs wandeln den Strom permanent um (AC->DC->AC) und speisen Verbraucher stoßfrei aus dem internen Zwischenkreis. Es gibt keine Umschaltverzögerung."
            }
          }
        ]
      }
    ]
  },
  {
    id: "m4-net-basics",
    title: "4. Netzwerke und Internettechnologien [Grundlagen]",
    description: "Das OSI-Referenzmodell, IPv4-Subnetting, CIDR, statisches Routing und grundlegende Netzwerkberechnungen.",
    icon: "Network",
    lessons: [
      {
        id: "subnetting-re",
        title: "IPv4 Subnetting & CIDR",
        description: "Lerne Netze zu segmentieren, Broadcast-Adressen zu berechnen und CIDR-Notationen zu verstehen.",
        contentMarkdown: `### IPv4 Subnetting & CIDR
        
Subnetting ist das Aufteilen eines physischen Netzwerks in mehrere kleinere, logische Teilnetzwerke (Subnetze). Ein absolut grundlegendes Thema in jeder IHK-Abschlussprüfung und unerlässlich für den Aufbau strukturierter Netzwerke im Betrieb.

---

### Tiefergehende technische Erklärungen

#### 1. Die Anatomie einer IPv4-Adresse
Eine IPv4-Adresse besteht aus **32 Bits**, welche in **4 Oktette zu je 8 Bits** (durch Punkte getrennt) eingeteilt sind.
Jedes Oktett repräsentiert einen Dezimalwert zwischen $0$ und $255$.
Beispiel: \`192.168.1.50\`
Die Grenze zwischen dem **Netzwerkanteil** (welcher das Netz identifiziert) und dem **Hostanteil** (welcher den Broadcasthost und die IP-Adressen der Server/Clients festlegt) wird durch die **Subnetzmaske** bestimmt.

#### 2. CIDR (Classless Inter-Domain Routing)
Anstelle alter Netzklassen (Class A, B, C) wird heute CIDR verwendet. Die Präfix-Schreibweise (z.B. \`/24\`) gibt die Anzahl von 1-Bits in der Subnetzmaske von links nach rechts an.
- \`/24\` bedeutet: 24 gesetzte Bits ($\text{255.255.255.0}$). Es verbleiben 8 Bits für Hosts.
- Gesamtzahl der IP-Adressen: $2^{32 - \text{CIDR}} = 2^8 = 256$.
- Anzahl der **nutzbaren** IP-Adressen: $2^{32 - \text{CIDR}} - 2 = 254$.
- Warum minus 2?
  - Die **Netzwerkadresse** (alle Host-Bits = 0) identifiziert das Netz und kann keinem Client zugewiesen werden.
  - Die **Broadcastadresse** (alle Host-Bits = 1) dient dem Senden von Paketen an alle Teilnehmer des Netzes.

#### 3. Binärer Rechenweg für Fortgeschrittene
Beispiel IP: **\`172.16.85.90/27\`**
1. **Masken-Dezimalwert ermitteln:** Bei \`/27\` sind im 4. Oktett 3 Bits gesetzt ($27 - 24 = 3$).
   - Binär im letzten Oktett: \`11100000\`
   - Dezimalwert: $128 + 64 + 32 = 224$ $\rightarrow$ Subnetzmaske ist \`255.255.255.224\`.
2. **Magische Schrittweite bestimmen:** Nutze den Wert des niederwertigsten gesetzten Netz-Bits (das 3. Bit von links im letzten Oktett hat den Stellenwert $32$). Deine Netze steigen also immer in $32$er Schritten! ($0, 32, 64, 96, 128, ...$)
3. **Netzadresse ablesen:** Der Host-Teil hat den Wert \`90\`. Welcher $32$er Schritt liegt am dichtesten unter \`90\`? Es ist die **\`64\`**.
   - Netzadresse: **\`172.16.85.64\`**
4. **Broadcastadresse ablesen:** Liegt ein Bit vor dem nächsten Subnetz ($64 + 32 = 96$).
   - Broadcastadresse: $96 - 1 = \mathbf{95}$ $\rightarrow$ **\`172.16.85.95\`**
5. **Nutzbarer Hostbereich:** Alle IPs zwischen Netz- und Broadcastadresse: **\`172.16.85.65\`** bis **\`172.16.85.94\`**.

---

### Best Practices aus der Praxis

1. **Vermeidung von Überlappungen:** Planst du VPN-Standortvernetzungen im Betrieb, nutze niemals Standardnetze wie \`192.168.0.0/24\` oder \`192.168.1.0/24\`. Fast jedes Heimnetz nutzt diese. Bei VPN-Tunneln führt dies sofort zu IP-Routingkonflikten.
2. **Netzsegmentierung nach Zweck (Least Privilege):** Segmentiere logische Firmenstrukturen strikt per Subnetz & VLAN:
   - Verwaltung / Clients: \`/24\` (genug IPs für Mitarbeiter)
   - VoIP Telefonie: \`/24\` (getrennt, um Quality of Service (QoS / Priorisierung) zu ermöglichen)
   - Drucker / Peripherie: \`/25\` oder \`/26\`
   - Server-Infrastrukturen: \`/24\`
3. **Point-to-Point (P2P) Netze:** Für Router-zu-Router Verbindungen (Transitnetze) nutzt man standardmäßig \`/30\`-Netze (bietet genau 2 nutzbare IP-Adressen) oder modern \`/31\` Netze nach RFC 3021.

---

### Häufige Fehlerquellen & IHK-Stolpersteine

- ⚠️ **Klassischer Off-by-One Fehler:** Berechnung der Hostanzahl mit $2^n$ statt $2^n - 2$. In IHK-Prüfungen verlierst du hier wertvolle Punkte.
- ⚠️ **Der falsche Oktett-Bereich:** Achte genau auf das Oktett, in dem gearbeitet wird! Bei \`/18\` verändert sich das *dritte* und nicht das vierte Oktett.
- ⚠️ **Standard-Gateway vergessen:** Das Gateway (häufig die erste \`.1\` oder die letzte nutzbare IP) liegt logischerweise *im* gleichen Subnetz wie die Clients. Liegt es außerhalb, kann der Client das Netz nicht verlassen.`,
        exercises: [
          {
            id: "m4-sub-ex1",
            title: "Subnetzmaske bestimmen",
            type: ExerciseType.MULTIPLE_CHOICE,
            xpReward: 15,
            multipleChoice: {
              question: "Welche Subnetzmaske entspricht der CIDR-Notation /27?",
              options: [
                "255.255.255.192",
                "255.255.255.224",
                "255.255.255.240",
                "255.255.255.248"
              ],
              correctAnswerIndex: 1,
              explanation: "Ein /27-Präfix bedeutet, dass 27 Bits aktiviert sind. Im letzten Oktett sind das 3 Bits (128 + 64 + 32 = 224). Daher lautet die Maske 255.255.255.224."
            }
          },
          {
            id: "m4-sub-calc-1",
            title: "Zweites Subnetting-Beispiel",
            type: ExerciseType.NETWORK_SUBNETTING,
            xpReward: 25,
            subnetting: {
              ipAddress: "192.168.12.85",
              cidr: 26,
              questionType: "network-address",
              questionText: "Berechne die Netzadresse für die IP-Adresse 192.168.12.85/26.",
              correctAnswer: "192.168.12.64",
              explanation: "/26 segmentiert das letzte Oktett in Schritte von 64er Blöcken (0, 64, 128, 192). Die Zahl 85 liegt im Block ab 64. Die Netzadresse ist daher 192.168.12.64."
            }
          },
          {
            id: "m4-sub-calc-2",
            title: "Broadcast-Adresse berechnen",
            type: ExerciseType.NETWORK_SUBNETTING,
            xpReward: 25,
            subnetting: {
              ipAddress: "172.16.45.130",
              cidr: 28,
              questionType: "broadcast-address",
              questionText: "Berechne die Broadcast-Adresse für die IP-Adresse 172.16.45.130/28.",
              correctAnswer: "172.16.45.143",
              explanation: "/28-Maske entspricht 255.255.255.240. Die Subnetze steigen in 16er-Schritten. Für .130 liegt das Netz bei .128 (.128 bis .143). Die Broadcast-Adresse ist somit 172.16.45.143."
            }
          },
          {
            id: "m4-sub-calc-3",
            title: "Letzte nutzbare IP bestimmen",
            type: ExerciseType.NETWORK_SUBNETTING,
            xpReward: 25,
            subnetting: {
              ipAddress: "10.0.8.20",
              cidr: 22,
              questionType: "last-usable",
              questionText: "Bestimme die letzte nutzbare Host-IP in dem Subnetz, in dem sich die IP-Adresse 10.0.8.20/22 befindet.",
              correctAnswer: "10.0.11.254",
              explanation: "Ein /22-Präfix belegt im dritten Oktett 6 Bits für das Netz, was Blockgrößen von 4 entspricht im dritten Oktett. Das Netz fängt bei 10.0.8.0 an und endet bei 10.0.11.255. Die letzte nutzbare IP-Adresse ist die Adresse vor der Broadcast-Adresse, also 10.0.11.254."
            }
          },
          {
            id: "m4-sub-calc-4",
            title: "Nutzbare Hosts berechnen",
            type: ExerciseType.NETWORK_SUBNETTING,
            xpReward: 25,
            subnetting: {
              ipAddress: "192.168.0.0",
              cidr: 21,
              questionType: "num-hosts",
              questionText: "Wie viele nutzbare Host-IP-Adressen stehen in einem Netzwerk mit der CIDR-Notation /21 zur Verfügung?",
              correctAnswer: "2046",
              explanation: "Ein /21-Netz hat 11 Bits für Host-Adressen (32 - 21 = 11). Die Anzahl der IP-Adressen beträgt 2^11 = 2048. Zieht man Netz- und Broadcastadresse ab, bleiben 2048 - 2 = 2046 nutzbare IPs übrig."
            }
          }
        ]
      },
      {
        id: "routing-re",
        title: "OSI-Modell & Routing",
        description: "Das OSI-Modell und grundlegendes Schicht-3-Routing verstehen.",
        contentMarkdown: `### Das OSI 7-Schichtenmodell & Routing

Das OSI-Referenzmodell ist das konzeptionelle Fundament für das Verständnis jeglicher Netzwerkkommunikation. Router verbinden verschiedene, eigenständige Netzwerke miteinander auf **Schicht 3 (Network Layer / Vermittlungsschicht)** des OSI-Modells.

---

### Tiefergehende technische Erklärungen

#### 1. Die 7 Schichten des OSI-Modells (S-P-D-T-N-D-P / Eselsbrücke "Please Do Not Throw Sausage Pizza Away")
1. **Physical Layer (Bitübertragungsschicht):** Übertragung roher Bits über physische Medien (Kupfer, Glasfaser, WLAN). **Einheiten:** Bits. **Geräte:** Repeater, Hubs.
2. **Data Link Layer (Sicherungsschicht):** Logische Punkt-zu-Punkt-Verbindungen innerhalb derselben Broadcast-Domäne. Erkennt Übertragungsfehler. **Einheiten:** Frames (Rahmen). **Mac-Adressierung.** **Geräte:** Layer-2-Switches, Bridges.
3. **Network Layer (Vermittlungsschicht):** Wegfindung (Routing) über Netzwerkgrenzen hinweg. **Einheiten:** Packets (Pakete). **IP-Adressierung (IPv4/IPv6).** **Geräte:** Router, Layer-3-Switches.
4. **Transport Layer (Transportschicht):** End-to-End Verbindungskontrolle. Segmentierung von Datenströmen, Fehlerkontrolle und Flusssteuerung (TCP vs. UDP). **Einheiten:** Segmente (TCP) / Datagramme (UDP). **Ports.**
5. **Session Layer (Sitzungsschicht):** Steuerung der Verbindungen (Sitzungen) zwischen Endanwendungen. Auf- und Abbau von Dialogen.
6. **Presentation Layer (Darstellungsschicht):** Übersetzung von Anwendungsdaten in netzwerkkompatible Formate (und umgekehrt). Verschlüsselung (TLS/SSL) und Datenkomprimierung.
7. **Application Layer (Anwendungsschicht):** Schnittstelle für Netzwerkanwendungen (Browser, Mail-Clients). **Protokolle:** HTTP, FTP, SMTP, DNS, DHCP.

#### 2. Kapselung (Encapsulation) & Dekapselung
- Sendet ein Client Daten, wandern diese von Schicht 7 nach Schicht 1 nach unten. Auf jeder Schicht wird ein spezifischer Header (und auf Schicht 2 ein Trailer) angehängt.
- Der Empfänger liest diese Header von Schicht 1 bis Schicht 7 entgegengesetzt (Dekapselung), um die reinen Nutzdaten zu extrahieren.

#### 3. Wie funktioniert IP-Routing konkret?
Ein Router liest bei einem eingehenden IP-Paket die **Ziel-IP-Adresse** aus und gleicht sie mit seiner **Routing-Tabelle** ab.
- **LPM (Longest Prefix Match):** Hat der Router mehrere passende Routen-Einträge für ein Paket, wählt er immer die Route mit der längsten Subnetzmaske (dem genauesten Match).
- **Default-Gateway (Standardroute \`0.0.0.0/0\`):** Wenn es keinen passenden Routing-Eintrag für eine Ziel-IP gibt, wird das Paket an das Standard-Gateway weitergeleitet. Existent auf jedem Client und Router.

---

### Best Practices aus der Praxis

1. **Vermeidung von Routing-Schleifen:** Setze dynamische Routing-Protokolle (wie OSPF oder BGP) oder achte bei statischen Routen peinlichst genau darauf, dass Router A Pakete für ein bestimmtes Netz nicht wieder an Router B zurückschickt, falls dieses Netz ausfällt (Gefahr von Paketkreisel-Erschöpfung $\rightarrow$ TTL läuft ab).
2. **Standard-Gateway-Platzierung:** Platziere das Standard-Gateway immer auf redundanten Core-Switches oder Routern mithilfe von Protokollen wie **HSRP** (Cisco) oder **VRRP** (offener Standard). Dadurch teilen sich zwei physische Router eine virtuelle Gateway-IP. Fällt ein Router aus, übernimmt der zweite nahtlos die IP.
3. **Symmetrisches vs. Asymmetrisches Routing:** Pakete müssen für den Rückweg nicht denselben physischen Pfad nutzen wie für den Hinweg. In Firewall-gesicherten Firmennetzen ist asymmetrisches Routing jedoch brandgefährlich, da Firewalls State-Pakete verwerfen, wenn sie den Verbindungsaufbau (Handshake) auf dem Hinweg nicht selbst gesehen haben.

---

### Häufige Fehlerquellen & IHK-Stolpersteine

- ⚠️ **Switch vs. Router Verwechslung:** In der Prüfung wird oft gefragt, welches Gerät Broadcast-Domänen trennt. Hier gilt: **Switches leiten Broadcasts weiter**, nur **Router blockieren standardmäßig Broadcasts** und trennen damit Broadcast-Domänen.
- ⚠️ **Kapselungsverständnis:** Zuordnung von Protokollen zu falschen Schichten. DNS läuft z.B. auf Schicht 7 (Application) für den Anwender, nutzt aber Schicht 4 (UDP Port 53) für den Transport und Schicht 3 (IP) für das Routing.
- ⚠️ **TTL (Time to Live) unterschätzen:** IPv4-Pakete haben ein TTL-Feld (8 Bit, max. 255). Jeder Router-Hop dekrementiert diesen Wert um 1. Steht er auf 0, verwirft der Router das Paket und meldet dies per ICMP Paket zurück (Grundprinzip von \`traceroute\`). In extrem tiefen Netzwerkhierarchien kann dies zu Verbindungsfehlern führen.`,
        exercises: [
          {
            id: "m4-rot-ex1",
            title: "Default Route erkennen",
            type: ExerciseType.MULTIPLE_CHOICE,
            xpReward: 15,
            multipleChoice: {
              question: "Mit welchem Netzwerkeintrag wird eine Standardroute (Default Route) in einer Routingtabelle dargestellt?",
              options: [
                "127.0.0.1/8",
                "0.0.0.0/0",
                "255.255.255.255/32",
                "192.168.0.0/16"
              ],
              correctAnswerIndex: 1,
              explanation: "0.0.0.0/0 (mit der Subnetzmaske 0.0.0.0) steht für jedes beliebige unbekannte Zielnetz und repräsentiert das Standard-Gateway."
            }
          }
        ]
      }
    ]
  },
  {
    id: "m5-virtual-win",
    title: "5. Virtualisierung und Betriebssysteme - Windows",
    description: "Windows Client- und Server-Virtualisierung mit Hyper-V, Type-1 und Type-2 Hypervisoren.",
    icon: "Settings2",
    lessons: [
      {
        id: "win-virtualization",
        title: "Einführung in Hyper-V & Virtualisierungs-Typen",
        description: "Hyper-V-Architektur und Betriebssystemunterstützung auf Windows-Prägung.",
        contentMarkdown: `### Client- und Server-Virtualisierung mit Windows Hyper-V

Virtualisierung ermöglicht es, mehrere isolierte Gastsysteme (VMs) auf einer einzigen physischen Hardware (Host) hocheffizient zu betreiben.

---

### Tiefergehende technische Erklärungen

#### 1. Hypervisor-Klassifizierungen
- **Type-1 Hypervisor (Bare-Metal):** Installiert direkt auf der physischen Hardware (ohne separates Host-Betriebssystem). Extrem performant, latenzarm und ressourcenschonend.
  - *Beispiele:* Microsoft Hyper-V Server (Standalone), VMware ESXi, Proxmox VE (KVM).
- **Type-2 Hypervisor (Hosted):** Läuft als Software-Anwendung auf einem installierten, vollständigen Client- oder Server-Betriebssystem.
  - *Beispiele:* Oracle VM VirtualBox, VMware Workstation, VMware Player.

#### 2. Virtual Switch (vSwitch) Netzwerktopologien in Hyper-V
Ein wichtiges IHK-Lieblingsthema ist das Routing über virtuelle Switches:
- **Externer Switch (External):** Verbindet die VMs mit dem physischen Netzwerk des Hosts und ermöglicht ihnen die Kommunikation nach außen (und umgekehrt). Der physische Netzwerkwerkadapter des Hosts wird hierfür an den vSwitch gebunden.
- **Interner Switch (Internal):** Ermöglicht die Kommunikation zwischen den VMs untereinander sowie zwischen den VMs und dem physischen Host-Betriebssystem. Es besteht **keine** Verbindung zum physischen LAN nach außen.
- **Privater Switch (Private):** Ermöglicht ausschließlich die Kommunikation der VMs untereinander. Weder der Host noch das physische LAN können auf diese VMs über dieses Netz zugreifen. Perfekt für isolierte Testumgebungen (AD-Labore).

#### 3. Virtuelle Festplattenformate & Auslastung
- **VHD vs. VHDX:** VHDX ist das moderne Format und unterstützt virtuelle Festplatten mit bis zu **64 TB** (VHD nur 2 TB). Zudem bietet es Schutz vor Datenkorruption bei Stromausfällen durch Metadaten-Journaling.
- **Dynamische Expansion (Dynamically Expanding):** Die Datei wächst physikalisch erst an, wenn Daten hineingeschrieben werden. Spart initial Speicherplatz.
- **Feste Größe (Fixed Size):** Reserviert den gesamten Speicherplatz sofort auf dem Datenträger des Hosts. Schützt vor Overprovisioning-Ausfällen und liefert die beste Performance im RZ.

---

### Best Practices aus der Praxis

1. **Dynamischen Arbeitsspeicher verwenden:** Hyper-V erlaubt es, VMs mit einer minimalen, einer Start- und einer maximalen RAM-Größe zu starten. Dadurch können ungenutzte RAM-Ressourcen schlafender Maschinen dynamisch freigegeben und an aktive Server zugewiesen werden.
2. **Snapshots/Prüfpunkte löschen:** Prüfpunkte erstellen zusätzliche Differenzfestplatten (\`.avhdx\`). Läuft eine VM lange mit aktiven Prüfpunkten, wächst der Storage-Bedarf unkontrolliert an, was die Lese-/Schreibleistung massiv herabsetzt. Vor Backup-Zyklen müssen alle Prüfpunkte gemerged werden.

---

### Häufige Fehlerquellen & IHK-Stolpersteine

- ⚠️ **Netzwerk-Aussperrung bei vSwitch-Generierung:** Wenn ein externer Switch über den einzigen physischen LAN-Port des Hosts erstellt wird, muss zwingend die Checkbox *"Gemeinsames Verwenden dieses Netzwerkadapters für das Verwaltungsbetriebsystem zulassen"* aktiv sein. Andernfalls verliert der Administrator sofort den Remote-Zugriff (RDP) auf den Virtualisierungshost.
- ⚠️ **Klassischer Overprovisioning-Crash:** Wenn viele dynamisch wachsende Festplatten oder dynamischer RAM verwendet werden, kann die Summe der "virtuellen" Limits die physische Festplattenkapazität des Hosts übersteigen. Schreibt eine VM plötzlich große Datenmengen (z.B. Log-Rotationen), läuft das physische Volume voll und **alle** VMs des Hosts pausieren augenblicklich mit einem kritischen Fehler.`,
        exercises: [
          {
            id: "m5-ex1",
            title: "Hypervisor Typen",
            type: ExerciseType.MULTIPLE_CHOICE,
            xpReward: 15,
            multipleChoice: {
              question: "Zu welchem Typ gehört Microsoft Hyper-V, wenn es direkt auf Server-Hardware (Bare-Metal) installiert ist?",
              options: [
                "Type-1 Hypervisor",
                "Type-2 Hypervisor",
                "Type-3 Client-Hypervisor",
                "Hybrid-Containerzugang"
              ],
              correctAnswerIndex: 0,
              explanation: "Bare-Metal Hypervisoren wie ESXi oder Bare-Metal Hyper-V laufen direkt auf der physikalischen Server-Hardware und werden als Type-1 bezeichnet."
            }
          }
        ]
      }
    ]
  },
  {
    id: "m6-support-qm",
    title: "6. Service und Support; Qualitätsmanagment",
    description: "ITIL-Framework, Incident- & Problem-Management, Service Desk und SLAs im Systembetrieb.",
    icon: "BadgeInfo",
    lessons: [
      {
        id: "itil-basics",
        title: "ITIL & Service Level Agreements (SLA)",
        description: "Verständnis von Service-Management, Reaktionszeiten und Eskalationsstufen.",
        contentMarkdown: `### ITIL (Information Technology Infrastructure Library)
        
ITIL ist das weltweit am häufigsten genutzte Framework für das IT-Service-Management (ITSM). Es beschreibt standardisierte Prozesse zur bestmöglichen Steuerung und wertschöpfenden Bereitstellung von IT-Dienstleistungen.

---

### Tiefergehende technische Erklärungen

#### 1. Kernbegriffe der Betriebsführung nach ITIL v4
- **Incident (Störung):** Eine ungeplante Unterbrechung oder Qualitätsminderung eines IT-Services (z.B. "Drucker im Personalbereich druckt nicht"). *Hauptziel des Incident Managements:* Schnelle Wiederherstellung des vertraglich vereinbarten Service-Normalbetriebs mittels Workarounds (z.B. Umleitung auf einen Nachbary-Drucker).
- **Problem:** Die zugrundeliegende, oft noch unbekannte Ursache für einen oder mehrere Incidents (z.B. "Fehlerhafte IP-Routing-Tabelle auf dem lokalen Switch"). *Hauptziel des Problem Managements:* Ursachenanalyse (Root Cause Analysis - RCA), Finden dauerhafter Lösungen und Bereitstellung von "Known Errors".
- **Service Request (Serviceanfrage):** Eine vom Anwender initiierte Routine-Anfrage, die keine Störung darstellt (z.B. "Zurücksetzen des Passworts", "Bestellung eines neuen Notebooks").

#### 2. SLA-Vertragstypen & Kaskadierung
- **SLA (Service Level Agreement):** Vereinbarung direkt zwischen dem IT-Dienstleister und dem Endkunden.
- **OLA (Operational Level Agreement):** Vereinbarung zwischen zwei internen Abteilungen desselben IT-Dienstleisters (z.B. zwischen dem Service Desk und dem Netzwerk-Team, um eine Störung in maximal 2 Stunden zu lösen).
- **UC (Underpinning Contract):** Ein rechtlich bindender Vertrag mit einem externen Zulieferer (Drittepartei, z.B. Verträge mit der Telekom für die Internet-Leitung oder mit Dell für Server-Ersatzgarantien).

#### 3. Qualitätsmanagement (PDCA-Zyklus)
Qualitätsmanagement sichert die kontinuierliche Verbesserung von Prozessen (Continual Service Improvement - CSI).
- **Plan (Planen):** IST-Zustand analysieren, Verbesserungsziele stecken, Konzepte ausarbeiten.
- **Do (Ausführen):** Prozesse im kleinen Rahmen implementieren und testen (Pilotphase).
- **Check (Überprüfen):** Die Ergebnisse und Performancedaten messen und mit den Zielen abgleichen.
- **Act (Agieren/Optimieren):** Den neuen Prozess als Standard etablieren und global ausrollen. Das Deming-Rad dreht sich unaufhörlich weiter.

---

### Best Practices aus der Praxis

1. **Eskalationspfade definieren:** Es muss ein klarer Schwellenwert festgelegt sein, wann ein offenes Ticket automatisch von der Schicht 1 (First-Level-Support) an Schicht 2 oder Schicht 3 eskaliert wird. Dies schützt vor Verstößen gegen die vertraglich zugesicherten Lösungszeiten im SLA.
2. **Klares Reporting (SLA-Verfügbarkeitsrechnung):**
   - Ein Jahr hat $365 \text{ Tage} \times 24 \text{ Std.} = 8.760 \text{ Stunden}$.
   - Erfordert ein SLA eine Serververfügbarkeit von **99,9%**, lautet die Rechnung für die maximal zulässige Ausfallzeit pro Jahr:
     $$8.760 \text{ h} \times (1 - 0.999) = 8{,}76 \text{ Stunden} \quad (\approx 8 \text{ h } 45 \text{ Min.})$$
   - Liegt die tatsächliche Ausfallzeit darüber, drohen dem Dienstleister empfindliche Vertragsstrafen (Pönalen).

---

### Häufige Fehlerquellen & IHK-Stolpersteine

- ⚠️ **Mischung von Incident und Problem in Dokumenten:** In IHK-Prüfungen führt die falsche Zuordnung von Begriffen zu massivem Punktabzug. Ein Absturz eines SQL-Datenbankservers ist ein Incident. Der Software-Bug im Tabellen-Index ist das zugrundeliegende Problem.
- ⚠️ **Kalkulation ohne geplante Wartungsfenster:** Wenn SLAs formuliert werden, müssen "geplante Wartungszeiten" (z.B. Sonntag 02:00 - 04:00 Uhr) vertraglich explizit aus der Berechnung der garantierten Systemverfügbarkeit ausgeschlossen werden. Geschieht dies nicht, reduzieren Routine-Patches sofort die vertraglich vereinbarten Verfügbarkeits-Prozentsätze.`,
        exercises: [
          {
            id: "m6-ex1",
            title: "Incident vs. Problem",
            type: ExerciseType.MULTIPLE_CHOICE,
            xpReward: 15,
            multipleChoice: {
              question: "Wie unterscheidet das ITIL-Framework einen Incident von einem Problem?",
              options: [
                "Ein Incident ist teurer zu beheben als ein Problem.",
                "Ein Incident bezeichnet die konkrete Störung; ein Problem ist die unbekannte Ursache dahinter.",
                "Ein Incident ist hardwarebedingt; ein Problem ist immer softwarebedingt.",
                "Es gibt laut ITIL keinen Unterschied."
              ],
              correctAnswerIndex: 1,
              explanation: "Incidents beheben Symptome (schneller Workaround), während das Problem-Management nach der Kernursache forscht, um wiederholte Vorfälle dauerhaft zu vermeiden."
            }
          }
        ]
      }
    ]
  },
  {
    id: "m7-security-gdpr",
    title: "7. Informationssicherheit und Datenschutz",
    description: "DSGVO (Datenschutz-Grundverordnung), BSI-Grundschutz, TOMs und organisatorische IT-Sicherheit.",
    icon: "FolderLock",
    lessons: [
      {
        id: "gdpr-toms",
        title: "DSGVO-Grundlagen & Technische Maßnahmen",
        description: "Verarbeitung personenbezogener Daten und technische, organisatorische Maßnahmen (TOM).",
        contentMarkdown: `### DSGVO im Systemintegrations-Alltag

Der Schutz personenbezogener Daten sowie die Wahrung der IT-Sicherheit sind gesetzlich über die europäische **Datenschutz-Grundverordnung (DSGVO)** und das BSI-Gesetz geregelt.

---

### Tiefergehende technische Erklärungen

#### 1. Personenbezogene Daten & Grundprinzipien der DSGVO
Unter personenbezogenen Daten versteht man all jene Informationen, die Rückschlüsse auf eine identifizierbare natürliche Person zulassen (z.B. IP-Adressen, Namen, Telefonnummern, Geodaten, Browser-Fingerabdrücke).
Die Verarbeitung unterliegt strengen Prinzipien:
- **Zweckbindung:** Daten dürfen nur für den exakten Zweck verarbeitet werden, für den sie erhoben wurden.
- **Datenminimierung:** Es dürfen nur so viele Daten erhoben werden, wie für den Zweck zwingend notwendig sind.
- **Rechtmäßigkeit:** Jede Datenverarbeitung benötigt eine Einwilligung oder eine gesetzliche Grundlage (z.B. berechtigtes Interesse, Vertragserfüllung).

#### 2. Technische und Organisatorische Maßnahmen (TOM nach Art. 32 DSGVO)
Unternehmen müssen Schutzmaßnahmen implementieren, um das Risiko für die Rechte und Freiheiten der Personen zu minimieren. Diese gliedern sich in die klassischen Schutzziele der IT-Sicherheit:
- **Vertraulichkeit:** Versperrte Serverräume, Biometrie (Zutrittskontrolle), rollenbasierte Active-Directory-Rechte (Zugriffskontrolle), TLS/WPA3 (Übertragungskontrolle).
- **Integrität:** Dateisystem-Rechte, Schutz vor Schadsoftware, digitale Signaturen und Hashwertprüfungen (z.B. SHA-256) gegen unerlaubte Modifikationen.
- **Verfügbarkeit & Belastbarkeit:** Raid-Systeme, Backup-Konzepte (3-2-1-Regel), redundante Netzteile (USV) und Klimatisierung gegen technischen Ausfall.

#### 3. BSI IT-Grundschutz und ISO/IEC 27001
- **ISO 27001:** Der weltweite Standard für den Aufbau eines **ISMS** (Information Security Management System). Definiert, wie Informationssicherheit organisatorisch gesteuert wird (Leitlinien, Risikoanalysen, Schulungen).
- **BSI IT-Grundschutz:** Das deutsche Standard-Vorgehensmodell des BSI (Bundesamt für Sicherheit in der Informationstechnik). Liefert vordefinierte, konkrete Sicherheitsanforderungen (sogenannte **Grundschutz-Bausteine**) für Hardware, Software, Netzwerke und Personal.

---

### Best Practices aus der Praxis

1. **Vollständige Pseudonymisierung:** Wann immer möglich, sollten Identifikatoren in Logdateien gegen künstliche Schlüssel (Hashes) getauscht werden. Dies senkt den regulatorischen Schutzbedarf drastisch.
2. **Recht auf Vergessenwerden:** Stelle sicher, dass Löschkonzepte existieren, welche automatisierte SQL-\`DELETE\`-Klauseln triggern, sobald gesetzliche Aufbewahrungsfristen (z.B. nach HGB oder GoBD) abgelaufen sind.

---

### Häufige Fehlerquellen & IHK-Stolpersteine

- ⚠️ **Meldepflicht bei Datenpannen ignoriert:** Bei einem nachweislichen Datenverlust oder Diebstahl (z.B. gehackte DB) muss der Vorfall zwingend binnen **72 Stunden** an die zuständige Landesdatenschutzbehörde gemeldet werden. Ein Verschweigen führt zu drakonischen Bußgeldern.
- ⚠️ **Sicherheit verwechseln mit Datenschutz:** Ein hervorragend gesicherter Server (TOMs erfüllt) schützt vor Hackern, kann aber dennoch gegen den Datenschutz verstoßen, wenn er illegaler- oder unzulässigerweise Daten von Webseitenbesuchern loggt und ohne Einwilligung analysiert. Sie sind zwei Seiten derselben Medaille.`,
        exercises: [
          {
            id: "m7-ex1",
            title: "TOMs zuordnen",
            type: ExerciseType.MULTIPLE_CHOICE,
            xpReward: 15,
            multipleChoice: {
              question: "Unter welche Schutzkategorie der 'Technischen und Organisatorischen Maßnahmen' (TOM) fällt ein Backup-System?",
              options: [
                "Pseudonymisierung",
                "Vertraulichkeit",
                "Verfügbarkeit",
                "Zugriffskontrolle"
              ],
              correctAnswerIndex: 2,
              explanation: "Backups gewährleisten, dass bei Systemverlust oder Ransomware-Angriffen Daten schnell und vollständig wiederhergestellt werden können (Verfügbarkeit)."
            }
          }
        ]
      }
    ]
  },
  {
    id: "m8-eco1",
    title: "8. Wirtschaftliche Grundlagen 1",
    description: "Kaufmännische Grundlagen: Fixkosten, variable Kosten, Kosten-Nutzen-Analysen und Investitionen.",
    icon: "TrendingUp",
    lessons: [
      {
        id: "eco-fundamentals",
        title: "Kostenstruktur im IT-Infrastrukturprojekt",
        description: "Unterscheidung kaufmännischer Kostenarten und Grundzüge kaufmännischen Rechnens.",
        contentMarkdown: `### Wirtschaftliche Führung im IT-Betrieb

Ein IHK-Prüfer will neben erstklassiger Technik sehen, dass du kaufmännisch denkst und handelst. Jedes IT-Projekt verursacht erhebliche Kosten, die strukturiert erfasst, geplant und überwacht werden müssen.

---

### Tiefergehende technische Erklärungen

#### 1. Kostenarten-Kategorisierung im Detail
- **Fixkosten ($K_f$):** Fallen unabhängig von der Auslastung, Nutzung oder Dienstleistungserbringung an (z.B. Miete für den Serverraum, Gehälter der IT-Admins, Versicherungen, lineare Abschreibungen auf Serverhardware).
- **Variable Kosten ($K_v$):** Verändern sich direkt mit dem Betriebsaufkommen oder Leistungsumfang (z.B. nutzungsabhängige Cloud-Gebühren pro Terabyte, Stromkosten der Server unter Maximallast oder Toner/Papier im Druckerpool).
- **Mischkosten:** Enthalten feste und variable Elemente (z.B. Internetanschluss mit einer festen Grundgebühr plus volumenabhängigem Traffic-Zuschlag).

#### 2. Der Break-Even-Point (Die Gewinnschwelle)
Der Break-Even-Point ($BEP$) bezeichnet die Auslastungsgrenze, an der die Umsatzerlöse (oder die realisierten Kosteneinsparungen) exakt deckungsgleich mit den Gesamtkosten des Systems sind. Ab dieser Menge wird Gewinn bzw. Rentabilität erwirtschaftet.
- **Berechnungsformel:**
  $$BEP = \frac{\text{Fixkosten } (K_f)}{\text{Verkaufspreis pro Stück } (p) - \text{variable Stückkosten } (k_v)}$$
  Der Nenner $(p - k_v)$ wird auch als **Deckungsbeitrag** ($db$) bezeichnet.

#### 3. Lineare Abschreibung (Absetzung für Abnutzung - AfA)
IT-Geräte verlieren über die Zeit an Wert. Diese Wertminderung wird monatlich/jährlich kaufmännisch als Aufwand verbucht. Bei der linearen Abschreibung wird der Anschaffungswert gleichmäßig auf die prognostizierte Nutzungsdauer verteilt:
- **Formel:**
  $$\text{Jährlicher Abschreibungsbetrag } = \frac{\text{Anschaffunskosten } (AK) - \text{Restwert}}{\text{Nutzungsdauer in Jahren (n)}}$$
  Laut steuerlichen AfA-Tabellen gilt für Serverhardware und Workstations standardmäßig eine Nutzungsdauer von **3 Jahren** (36 Monaten) zur vollständigen Abschreibung.

---

### Best Practices aus der Praxis

1. **AfA-Regeln beachten:** Beim Berechnen der Wirtschaftlichkeit deines Abschlussprojekts solltest du die linearisierte 3-jährige Abschreibung von Computerequipment korrekt einfließen lassen, um die tatsächliche kaufmännische Belastung pro Projektjahr realistisch darzustellen.
2. **Kosten-Nutzen-Verhältnisse monitoren:** Nutze bei Migrationsvorhaben immer Kostenstellenzuweisungen. Jedes IT-System sollte einer logischen Kostenstelle (z.B. "Abteilung Buchhaltung", "Zentrale IT") zugeordnet sein, um Verursacherrechnungen zu ermöglichen.

---

### Häufige Fehlerquellen & IHK-Stolpersteine

- ⚠️ **Kompensation von Umsatz und Ertrag:** In wirtschaftlichen Klausuren wird Ertrag (Wertzuwachs) häufig fälschlicherweise mit Umsatz (reine Einnahmen) gleichgesetzt.
- ⚠️ **AfA-Fehlkalkulation im ersten Jahr:** Wird ein Server im laufenden Geschäftsjahr (z.B. im September) angeschafft, darf er im ersten Jahr steuerrechtlich nur zeitanteilig (**pro rata temporis**) für die verbleibenden 4 Monate abgeschrieben werden, nicht als voller Jahresbetrag.`,
        exercises: [
          {
            id: "m8-ex1",
            title: "Fixe Kosten erkennen",
            type: ExerciseType.MULTIPLE_CHOICE,
            xpReward: 15,
            multipleChoice: {
              question: "Welche der folgenden Kostenarten stellt im IT-Bereich typischerweise fixe Kosten dar?",
              options: [
                "Monatliche Serverraum-Miete auf Basis eines 5-Jahres-Vertrags",
                "Pay-as-you-go Internet-Traffic-Gebühren bei Cloud-Anbietern",
                "Kauf von USB-Sticks nach projektspezifischem Einzelbedarf",
                "Verbrauch von Druckerpapier nach individuellem Nutzerbedarf"
              ],
              correctAnswerIndex: 0,
              explanation: "Die Miete ist vertraglich festgelegt und fällt unabhängig davon an, wie viele VMs auf den Servern im gemieteten Raum aktuell betrieben werden."
            }
          }
        ]
      }
    ]
  },
  {
    id: "m9-eco2",
    title: "9. Wirtschaftliche Grundlagen 2",
    description: "Total Cost of Ownership (TCO), Rentabilitätsrechnungen, ROI und Nutzwertanalysen.",
    icon: "TrendingUp",
    lessons: [
      {
        id: "eco2-tco-nwa",
        title: "Kostenstrukturanalyse (TCO) & Nutzwertanalyse (NWA)",
        description: "So triffst du strukturiert wirtschaftliche Architekturentscheidungen für dein IHK-Projekt.",
        contentMarkdown: `### Wirtschaftlichkeitsberechnungen für IHK-Projekte

Bei der Beschaffung, Modernisierung oder Migration komplexer IT-Systeme müssen im kaufmännischen Teil der IHK-Projektarbeit standardmäßig zwei Hauptverfahren eingesetzt und detailliert analysiert werden.

---

### Tiefergehende technische Erklärungen

#### 1. Nutzwertanalyse (NWA / Scoring-Modell)
Die NWA ist ein strukturiertes Entscheidungsverfahren, um nicht-monetäre (qualitative) Kriterien quantifizierbar zu machen (z.B. Benutzerfreundlichkeit, Skalierbarkeit, Support-Qualität, Hochverfügbarkeit).
- **Verfahrensschritte:**
  1. **Zielkriterien definieren** (z.B. "API-Schnittstellen", "Ausfallsicherheit").
  2. **Kriteriengewichtung ($g_i$):** Zuweisung von Relevanz in Prozent (Summe aller Gewichte muss exakt **100% bzw. 1,00** ergeben).
  3. **Punktevergabe ($p_i$):** Bewertung der Lösungskandidaten auf einer definierten Punkteskala (z.B. 1 bis 10 Punkte).
  4. **Teilnutzwert-Ermittlung:** Multiplikation von Gewichtung und Punktwert: $v_i = g_i \times p_i$.
  5. **Summierung:** Addition aller Teilnutzwerte ergibt den Gesamtnutzwert. Der Kandidat mit der höchsten Punktzahl gewinnt.

#### 2. Total Cost of Ownership (TCO / Gesamtbetriebskosten)
Die TCO-Betrachtung erfasst alle direkt und indirekt anfallenden Kosten eines Wirtschaftsgutes über den gesamten Produktlebenszyklus (Lifecycle-Planning, meist über 3-5 Jahre).
- **Direkte Kosten (Direct Costs):** Hardware-Anschaffungskosten, Hosting-Gebühren, Softwarelizenzgebühren, externe Consultingleistungen.
- **Indirekte Kosten (Indirect Costs):** Interne administrative Aufwände (Personalkosten der Admins für Installation, Updates und Monitoring), laufende Strom- und Klimatisierungskosten, Schulungsaufwände für Key-User, Support- und Wartungsverträge (SLA-Kosten).

#### 3. Return on Investment (ROI) & Rentabilität
Berechnet die Rendite des für ein IT-Projekt eingesetzten Kapitals.
- **Formel:**
  $$\text{ROI} = \frac{\text{Jährlicher Nettogewinn oder Einsparung}}{\text{Gesamtinvestitionskosten}} \times 100\%$$
  Gibt an, wann sich die getätigten Investitionen amortisiert haben (Payback-Period).

---

### Best Practices aus der Praxis

1. **Gegenüberstellung im IHK-Projekt:** Führe im betrieblichen Projektbericht immer eine Nutzwertanalyse (für die technische Entscheidungsfindung) **gepaart** mit einem Kostenvergleich (TCO für die wirtschaftliche Rechtfertigung) durch. Dies beweist ganzheitliche IT-Urteilskraft.
2. **Standardisierung der NWA-Kriterien:** Lass die Gewichtung der Nutzwertanalyse von Vertretern aller betroffenen Abteilungen (Einkauf, Admins, Endbenutzer) schätzen, um subjektive Einzelmeinungen zu dämpfen.

---

### Häufige Fehlerquellen & IHK-Stolpersteine

- ⚠️ **Mogelpackung bei NWA-Gewichten:** Es ist unzulässig, Kriterien nachträglich zu verändern oder die Gewichte anzupassen, nur um eine vorab favorisierte technische Lösung künstlich zum NWA-Sieger zu machen. Prüfungsausschüsse hinterfragen die Gewichtungen im Fachgespräch sehr kritisch.
- ⚠️ **Auslassen des "Faktor Mensch" bei TCO-Modellen:** Ein Cloud-System wird oft ausschließlich anhand der reinen Subscription-Preise bewertet. Die erheblichen Migrationsaufwände und notwendigen Schulungen der Administration werden ignoriert, was zu massiven Budgetüberschreitungen führt.`,
        exercises: [
          {
            id: "m9-ex1",
            title: "Bestandteile von TCO",
            type: ExerciseType.MULTIPLE_CHOICE,
            xpReward: 20,
            multipleChoice: {
              question: "Welche Kostenart wird bei einer reinen Hardware-Anschaffungskalkulation oft vergessen, ist aber elementarer Teil des TCO-Modells?",
              options: [
                "Reiner Einkaufspreis der Server-Komponenten",
                "Laufende Betriebskosten für Administration, Strom und Support über den gesamten Lebenszyklus",
                "Mehrwertsteuer bei Auslandseinfuhr",
                "Versandkosten des Herstellers"
              ],
              correctAnswerIndex: 1,
              explanation: "Die laufenden Lifecycle-Kosten (Strom, Support, Wartungsaufwand durch Admins) machen oft mehr als 70% der tatsächlichen Gesamtbetriebskosten (TCO) aus."
            }
          }
        ]
      }
    ]
  },
  {
    id: "m10-prog-structure",
    title: "10. Programmierung - Strukturierte Softwareentwicklung",
    description: "Pseudocode, Kontrollstrukturen, Logische Operatoren und Programmablaufpläne (PAP).",
    icon: "Terminal",
    lessons: [
      {
        id: "programming-logic",
        title: "Programmablaufpläne (PAP) & Struktogramme",
        description: "Logische Abläufe skizzieren und Kontrollstrukturen visuell modellieren.",
        contentMarkdown: `### Strukturierte Programmierung

Auch im Systemintegrations-Alltag (z.B. beim Schreiben komplexer Automatisierungs-Skripte oder Infrastruktur-Monitoring-Hooks) ist strukturiertes und logisch sauberes Vorgehen Pflicht. Logische Abläufe werden visuell oder textuell modelliert, bevor sie codiert werden.

---

### Tiefergehende technische Erklärungen

#### 1. Programmablaufplan (PAP / DIN 66001)
Ein PAP ist ein genormtes Ablaufdiagramm zur Darstellung von Programmen mittels standardisierter Symbole:
- **Oval (Grenzstelle):** Markiert Anfang und Ende (Start/Stop) des Programmvorgangs.
- **Rechteck (Operation):** Ein Verarbeitungsschritt, Befehl, Rechenvorgang oder eine Variablenzuweisung (z.B. \`Zähler = Zähler + 1\`).
- **Raute (Entscheidung):** Eine Bedingungsprüfung mit mindestens zwei Ausgängen (z.B. "Ja" / "Nein").
- **Parallelogramm (Ein-/Ausgabe):** Beschreibt den Datentransfer von oder zu Peripheriegeräten oder Dateien.
- **Unterprogramm-Symbol (Rechteck mit doppelten vertikalen Rändern):** Ruft eine separate Funktion oder Methode auf.

#### 2. Nassi-Shneiderman-Struktogramme (DIN 66261)
Struktogramme verzichten auf Pfeile und stellen Programmlogiken als geschachtelte Blöcke dar, was unstrukturierten "Spaghetti-Code" (GOTO-Statements) von vornherein verhindert:
- **Sequenz:** Rechteckige Blöcke sind einfach untereinander angeordnet.
- **Alternative (Verzweigung):** Ein in Dreiecke gespaltenes Rechteck (Bedingung oben, Pfad JA links, Pfad NEIN rechts).
- **Schleife (Iteration):** Ein umschließendes L-förmiges Symbol, das den inneren Rumpf so lange wiederholt, wie die Bedingung erfüllt ist.

#### 3. Schleifentypen im Vergleich
- **Kopfgesteuerte Schleife (Pre-Test-Schleife, z.B. \`while\`):** Die Bedingung wird *vor* dem Schleifendurchlauf geprüft. Ist sie anfangs falsch, wird der Schleifenrumpf **0-mal** ausgeführt.
- **Fußgesteuerte Schleife (Post-Test-Schleife, z.B. \`do-while\`):** Die Bedingung wird *nach* dem Schleifendurchlauf geprüft. Der Rumpf wird **mindestens 1-mal** ausgeführt.

#### 4. Logische Operatoren & Short-Circuit
- **AND (\`&&\`):** True, wenn beide Operanden True sind.
- **OR (\`||\`):** True, wenn mindestens ein Operand True ist.
- **NOT (\`!\`):** Kehrt den Wahrheitswert um.
- **Short-Circuit Evaluation:** Bei logischen Verknüpfungen bricht die Auswertung ab, sobald das Gesamtergebnis feststeht. Bei \`false && x\` wird \`x\` gar nicht erst ausgewertet (schützt vor NullPointerExceptions!).

---

### Best Practices aus der Praxis

1. **Erst entwerfen, dann codieren:** Skizziere bei komplexen Logiken (z.B. verschachtelten Berechtigungsprüfungen) erst einen PAP oder verfasse Pseudocode, um logische Sackgassen im Voraus zu erkennen.
2. **Klares Exception Handling:** Fange Fehler programmatisch ab (Try-Catch), anstatt Skripte im produktiven Betrieb stillschweigend mit einem Exit-Code ungleich Null abstürzen zu lassen.

---

### Häufige Fehlerquellen & IHK-Stolpersteine

- ⚠️ **Endlosschleifen:** Entstehen, wenn die Abbruchbedingung einer Schleife innerhalb des Schleifenrumpfs niemals erreicht werden kann (z.B. weil die Schleifenvariable im Rumpf nicht inkrementiert wird).
- ⚠️ **Off-by-One-Fehler bei Array-Iterationen:** Da Arrays in nahezu allen modernen Sprachen bei Index \`0\` starten, führt das Durchlaufen bis \`length\` anstelle von \`length - 1\` bei einem \`<=\`-Vergleich zu einem Array-IndexOutOfBounds-Fehler.`,
        exercises: [
          {
            id: "m10-ex1",
            title: "PAP Symbole",
            type: ExerciseType.MULTIPLE_CHOICE,
            xpReward: 15,
            multipleChoice: {
              question: "Welches Symbol stellt in einem Programmablaufplan (PAP) nach DIN eine Bedingungsabfrage/Entscheidung dar?",
              options: [
                "Rechteck",
                "Kreis",
                "Raute",
                "Parallelogramm"
              ],
              correctAnswerIndex: 2,
              explanation: "Die Raute wird für Entscheidungsverzweigungen (z.B. IF-Abfragen) genutzt, bei denen der Steuerungsfluss in zwei oder mehr Pfade aufgeteilt werden kann."
            }
          }
        ]
      }
    ]
  },
  {
    id: "m11-java-basics",
    title: "11. Programmiersprache Java und prozedurale Programmierung",
    description: "Variablentypen, prozedurale Java-Grundlagen, Operatoren und simple Kompilierungsprozesse.",
    icon: "Terminal",
    lessons: [
      {
        id: "java-intro",
        title: "Java-Bausteine & Datentypen",
        description: "Variablendeklaration, statische Typisierung und Steuerungsstrukturen in Java.",
        contentMarkdown: `### Java Grundlagen für Systemintegratoren

Java ist eine stark typisierte, objektorientierte, plattformunabhängige Programmiersprache. Für Systemintegratoren ist das Verständnis der Java-Laufzeitumgebung wichtig, da viele Enterprise-Dienste (z.B. Elasticsearch, Jenkins, Application Server) auf Java basieren.

---

### Tiefergehende technische Erklärungen

#### 1. Der Java-Kompilierungsprozess: JRE vs. JDK vs. JVM
Ein extrem beliebtes kaufmännisch-technisches Thema in Prüfungen ist die Unterscheidung der Systemkomponenten:
- **JDK (Java Development Kit):** Die komplette Entwicklungsumgebung. Enthält Werkzeuge wie den Compiler (\`javac\`), Debugger und das JRE. Wird benötigt, um Java-Code zu *schreiben* und zu kompilieren.
- **JRE (Java Runtime Environment):** Die reine Laufzeitumgebung für Endbenutzer. Enthält die JVM und die Java-Standardklassenbibliotheken. Reicht aus, um fertige Java-Programme auszuführen.
- **JVM (Java Virtual Machine):** Die eigentliche virtuelle Maschine, welche die Rechner-Infrastruktur abstrahiert. Sie interpretierte den vorcompilierten plattformneutralen **Bytecode** (\`.class\`-Dateien) zur Laufzeit und übersetzt ihn in maschinennahen Binärcode des jeweiligen OS.

#### 2. Typisierung: Statische Typisierung & primitive Datentypen
Java ist stark und statisch typisiert. Das bedeutet: Jede Variable muss vor ihrer Benutzung mit einem Datentyp deklariert werden, der sich nachträglich nicht mehr ändern lässt.
- **\`int\` (Integer):** 32-Bit Ganzzahl (Bereich: $-2^{31}$ bis $+2^{31}-1$). Perfekt für Ports, Indizes, lfd. Nummern.
- **\`double\`:** 64-Bit Gleitkommazahl für präzisere Bruchrechnungen.
- **\`boolean\`:** 8-Bit Wahrheitswert (\`true\` oder \`false\`).
- **\`char\`:** 16-Bit Unicode-Einzelzeichen (z.B. \`char category = 'A';\`, immer in einfachen Anführungszeichen).

#### 3. Referenzdatentypen
- **\`String\`:** Stellt unveränderbare (immutable) Zeichenketten dar (immer in doppelten Anführungszeichen deklariert, z.B. \`String serverRole = "Domain-Controller";\`).
- **Arrays & Collections:** Strukturierte Gruppierungen von Objekten oder Primitiven.

#### 4. Typkonvertierung (Type Casting)
- **Implizites Casten (Widening Casting):** Automatische Konvertierung von einem kleineren in einen größeren Datentyp (z.B. von \`int\` zu \`double\`), da kein Datenverlust droht.
- **Explizites Casten (Narrowing Casting):** Manuelle Konvertierung von einem größeren in einen kleineren Datentyp (z.B. \`(int) myDouble\`), erfordert ein Voranstellen des Zieltyps und birgt die Gefahr von Datenabschnitten und Präzisionsverlusten.

---

### Syntaxbeispiel für eine ausführbare Klasse
\`\`\`java
public class HelloWorld {
    // Der Einstiegspunkt für die JVM
    public static void main(String[] args) {
        System.out.println("Hallo, Systemintegrator!");
    }
}
\`\`\`

---

### Best Practices aus der Praxis

1. **JDK-Versionen abgleichen:** Achte beim Deployment von Java-Anfwendungen darauf, dass die installierte JRE auf dem Zielserver mindestens der Compiler-Version des JDK entspricht, mit dem die Anwendung kompiliert wurde. Höhere JRE-Versionen können älteren Bytecode ausführen, ältere JREs verwerfen neueren Bytecode jedoch mit einem \`UnsupportedClassVersionError\`.
2. **Speicheroptimierung (Heap-Sizing):** Limitiere bei ressourcenintensiven Java-Serverdiensten den maximalen Arbeitsspeicher der JVM beim Start gezielt via CLI-Argumenten (z.B. \`-Xms512m -Xmx2g\`), um zu verhindern, dass die JVM den gesamten Host-Arbeitsspeicher belegt.

---

### Häufige Fehlerquellen & IHK-Stolpersteine

- ⚠️ **String-Vergleich mit \`==\`-Operator:** Strings sind in Java Objekte. Nutzt du \`==\`, vergleichst du nur die Speicherreferenzen der beiden Strings, nicht deren tatsächlichen Textgehalt. Textinhalte müssen zwingend mit der Methode \`.equals()\` verglichen werden (z.B. \`if (key.equals("admin"))\`).
- ⚠️ **Klassennamen-Mismatch:** Der Name der öffentlichen Klasse in einer Java-Datei muss haargenau mit dem Dateinamen übereinstimmen. Eine Klasse \`public class DBConnector\` muss zwingend in einer Datei namens \`DBConnector.java\` abgespeichert sein, sonst verweigert der Compiler die Arbeit.`,
        exercises: [
          {
            id: "m11-ex1",
            title: "Java Einstiegspunkt",
            type: ExerciseType.MULTIPLE_CHOICE,
            xpReward: 20,
            multipleChoice: {
              question: "Wie heißt der zwingende Einstiegspunkt für eine eigenständige Java-Konsolen-Anwendung?",
              options: [
                "public static void main(String[] args)",
                "public void init()",
                "public static void run()",
                "private Hello()"
              ],
              correctAnswerIndex: 0,
              explanation: "Die main-Methode mit genau diesem Methodenkopf dient der Java Virtual Machine (JVM) als standardisierter Einstiegspunkt, um das Programm zu booten."
            }
          }
        ]
      }
    ]
  },
  {
    id: "m12-cps",
    title: "12. Cyberphysische Systeme",
    description: "Internet of Things (IoT), Industriesteuerungen, Sensornetzwerke und Schnittstellenanbindungen.",
    icon: "Network",
    lessons: [
      {
        id: "iot-systems",
        title: "IoT-Architekturen & Protokolle",
        description: "Architektur von cyberphysischen Systemen im modernen Netzwerkbetrieb.",
        contentMarkdown: `### Cyberphysische Systeme & IoT im Firmennetz

Ein cyberphysisches System (CPS) verbindet mechanische oder physische Hardwarekomponenten (wie Sensoren, Aktoren, Produktions- und Förderanlagen) eng mit digitalen Lösungsstrukturen, Softwarekomponenten und Netzwerkkommunikation.

---

### Tiefergehende technische Erklärungen

#### 1. Sensoren und Aktoren im Regelkreis
- **Sensoren:** Nehmen physikalische Zustände (wie Temperatur, Druck, Helligkeit, Luftfeuchtigkeit oder Vibrationen) wahr und wandeln sie in interpretierbare elektrische Signale um (Analoger-Digital-Wandler, ADC).
- **Aktoren:** Wandeln elektrische Steuerbefehle in physische Aktionen um (z.B. Stellmotoren, die ein Ventil öffnen, Heizstäbe, Relais, Warnlampen).

#### 2. MQTT (Message Queuing Telemetry Transport) in der Praxis
MQTT ist das dominierende Netzwerkprotokoll für Embedded-Systeme und Machine-to-Machine-Kommunikation (M2M) auf Schicht 7 des OSI-Modells.
- **Vorteil gegenüber HTTP:** Extrem geringer Header-Overhead (nur 2 Bytes im minimalen Paket), was Bandbreite und Akkulaufzeit der Mikrocontroller schont.
- **Publish/Subscribe-Architektur (PubSub):**
  - **Client:** Kann Publisher (sendet Daten), Subscriber (empfängt Daten) oder beides sein.
  - **Broker (Zentrale Instanz):** Verwaltet alle Kanäle (**Topics**), nimmt Datenpakete entgegen und verteilt sie an alle Clients, die das entsprechende Topic abonniert haben.
  - *Beispiel:* Ein Temperatursensor publisht auf \`/werkshalle/sensor01/temp\`. Eine Visualisierung abonniert diesen Pfad und rendert das Diagramm.
- **QoS (Quality of Service) Stufen:**
  - **QoS 0 (At most once):** Nachricht wird maximal einmal gesendet. Keine Empfangsbestätigung. Verlustrisiko hoch, aber minimaler Overhead.
  - **QoS 1 (At least once):** Nachricht kommt sicher an, eventuell aber mehrfach durch erneutes Senden bei ausbleibendem ACKs.
  - **QoS 2 (Exactly once):** Teure Vier-Wege-Handshake-Kommunikation. Nachricht kommt exakt einmal an. Unverzichtbar für kritische Steuerbefehle (z.B. Abschaltung bei Überhitzen).

#### 3. Edge- vs. Cloud-Computing
- **Edge-Computing:** Daten werden dezentral direkt am Ursprung (z.B. auf einem Industrie-PC direkt an der Maschine) verarbeitet, vorab gefiltert und ausgewertet.
  - *Vorteile:* Extrem geringe Latenzzeiten (Echtzeitsteuerung), reduzierte Netzwerkauslastung nach außen, Betrieb bleibt bei Internetunterbrechung gesichert.
- **Cloud-Computing:** Daten werden zentral gesammelt und verarbeitet (z.B. in MS Azure oder AWS).
  - *Vorteile:* Massive Rechenleistung für Big Data, einfacherer globaler Zugriff und langfristige Archivspeicherung für Machine Learning (Predictive Maintenance).

---

### Best Practices aus der Praxis

1. **VLAN-Isolierung von IoT-Hardware:** Verbinde cyberphysische und IoT-Systeme niemals direkt mit dem primären Produktivnetzwerk (Active Directory Client-Netz). Platziere alle IoT-Geräte in einem dedizierten, per Firewall abgeschirmten IoT-VLAN, das nur genau die Ports zum MQTT-Broker (z.B. TCP 1883 oder verschlüsselt 8883) durchlassen darf.
2. **Firmware-Zentralisierung:** Da Embedded-Geräte selten automatische Updates ziehen, nutze zentrale Orchestrierungs-Plattformen, um Sicherheitsupdates automatisiert auszurollen (Gefahr von Zombie-Botnetzen wie Mirai).

---

### Häufige Fehlerquellen & IHK-Stolpersteine

- ⚠️ **Klartext-Übertragung über MQTT:** Der Standardport 1883 überträgt Passwörter und Payload im Klartext. Prüfer fordern stets das Verwenden von **MQTTS** auf Port 8883, bei dem die Payload per TLS verschlüsselt wird und sich Clients idealerweise über SSL-Zertifikate gegenüber dem Broker authentifizieren.
- ⚠️ **Fehlender Pufferspeicher bei Edge-Ausfällen:** Fällt die Internetanbindung zur zentralen Cloud aus, müssen Edge-Gateways "Offline-Buffering" beherrschen (lokales Zwischenspeichern von Sensordaten in Ringpuffern), sonst gehen wertvolle Telemetriedaten unwiderruflich verloren.`,
        exercises: [
          {
            id: "m12-ex1",
            title: "MQTT Architektur",
            type: ExerciseType.MULTIPLE_CHOICE,
            xpReward: 15,
            multipleChoice: {
              question: "Welche Vermittlungskomponente koordiniert im MQTT-Protokoll die Nachrichtenübermittlung zwischen Absender und Empfänger?",
              options: [
                "WLAN Router",
                "MQTT Broker",
                "DHCP Server",
                "NAT Gateway"
              ],
              correctAnswerIndex: 1,
              explanation: "Der MQTT Broker empfängt alle einlaufenden Topic-Nachrichten und verteilt sie an alle Clients, die das jeweilige Topic abonniert haben."
            }
          }
        ]
      }
    ]
  },
  {
    id: "m13-db-sql1",
    title: "13. Datenbanken und SQL 1",
    description: "Einführung in relationale Datenbanken, Tabellenbeziehungen, Primärschlüssel und SQL-Grundbefehle.",
    icon: "FileText",
    lessons: [
      {
        id: "sql-fundamentals",
        title: "Relationale Datenmodelle & SELECTs",
        description: "Tabellenstrukturen erstellen, Primär- und Fremdschlüssel definieren, Datensätze abrufen.",
        contentMarkdown: `### Datenbank-Grundwissen für Fachinformatiker

Datenbanken sichern Daten persistent, strukturiert und konsistent. In relationalen Datenbanksystemen (RDBMS) wie PostgreSQL, MariaDB oder MS SQL Server werden Daten tabellarisch in Zeilen (Tupel/Records) und Spalten (Attribute/Fields) abgelegt.

---

### Tiefergehende technische Erklärungen

#### 1. Integrität & Schlüsselbeziehungen
- **Primary Key (Primärschlüssel - PK):** Ein eindeutiges Identifikationsmerkmal für jeden Datensatz. Er darf niemals \`NULL\` sein (Not-Null-Constraint) und darf in der Tabelle nur einmal existieren (Unique-Constraint). Häufig verwendet man künstliche (surrogate) Schlüssel wie eine fortlaufende Ganzzahl (Auto-Increment / Serial) oder UUIDs.
- **Foreign Key (Fremdschlüssel - FK):** Ein Attribut, das auf den Primärschlüssel einer anderen Tabelle verweist, um logische Verknüpfungen herzustellen.
- **Referenzielle Integrität:** Sie sichert, dass keine Fremdschlüssel-Verweise auf nicht existierende Primärschlüssel zeigen. Löscht man einen Kunden, verhindern RDBMS standardmäßig das Löschen, solange noch Bestellungen dieses Kunden existieren (RESTRICT), oder löschen alle zugehörigen Bestellungen automatisch mit (CASCADE).

#### 2. Normalisierung (Die ersten 3 Normalformen - NF)
Datenbanken werden normalisiert, um **Redundanzen** zu minimieren und **Anomalien** (Einfüge-, Änderungs-, Lösch-Anomalien) zu verhindern.
1. **1. Normalform (1. NF):** Alle Attribute müssen **atomar** sein (keine Mehrfachwerte/Aufzählungen in einer Zelle) und die Tabelle muss frei von sich wiederholenden Spaltengruppen sein.
2. **2. Normalform (2. NF):** Befindet sich in der 1. NF und jedes Nicht-Schlüssel-Attribut muss vom **vollständigen Primärschlüssel** funktionell abhängig sein (relevant bei zusammengesetzten Primärschlüsseln).
3. **3. Normalform (3. NF):** Befindet sich in der 2. NF und kein Nicht-Schlüssel-Attribut darf **transitiv** vom Primärschlüssel abhängen (Nicht-Schlüssel-Attribute dürfen untereinander keine Abhängigkeiten aufweisen).

#### 3. Grundstruktur eines SELECT-Abrufs (DML)
\`\`\`sql
SELECT name, abteilung, SUM(gehalt) AS gesamt_gehalt
FROM mitarbeiter
WHERE eintrittsdatum > '2023-01-01'
GROUP BY name, abteilung
HAVING SUM(gehalt) > 5000
ORDER BY gesamt_gehalt DESC
LIMIT 10;
\`\`\`
- Die logische **Reihenfolge der Ausführung** für die Datenbank-Engine weicht extrem von der Schreibweise ab:
  1. **FROM & JOIN:** Datenquellen ermitteln.
  2. **WHERE:** Zeilen vorab filtern.
  3. **GROUP BY:** Datensätze gruppieren.
  4. **HAVING:** Gruppierte Datensätze filtern (Achtung: WHERE kann keine Aggregatfunktionen filtern!).
  5. **SELECT:** Gewünschte Spalten projizieren und Ausdrücke berechnen.
  6. **ORDER BY:** Das Ergebnis sortieren.
  7. **LIMIT / OFFSET:** Ergebnismenge beschränken.

---

### Best Practices aus der Praxis

1. **Sinnvoller Index-Einsatz:** Verwende Indizes (vor allem B-Tree) auf Spalten, die extrem häufig in \`WHERE\`-Klauseln oder bei \`JOIN\`-Bedingungen verwendet werden. Ein Index beschleunigt Lesezugriffe drastisch, verlangsamt jedoch Schreibzugriffe (\`INSERT\`/\`UPDATE\`), da der Indexbaum bei jeder Änderung neu berechnet werden muss.
2. **Vermeidung von \`SELECT *\`:** Frage im Code immer exakt die benötigten Spalten ab (\`SELECT id, name\`). Das spart wertvolle Netzwerkbandbreite und verhindert Fehler, wenn die Tabellenstruktur später um neue Spalten erweitert wird.
3. **Sicherung durch Transaktionen (ACID):** Sollen zusammenhängende Schreibvorgänge (z.B. eine Banküberweisung: Abbuchung von Konto A und Gutschrift auf Konto B) durchgeführt werden, binde sie in eine Transaktion ein. Fällt einer der Schritte aus, stoßen wir einen \`ROLLBACK\` an, andernfalls wird alles per \`COMMIT\` festgeschrieben.

---

### Häufige Fehlerquellen & IHK-Stolpersteine

- ⚠️ **WHERE vs. HAVING Verwechslung:** In der Prüfung wird dieser Unterschied sehr gerne abgefragt. Merkregel: **WHERE filtert einzelne Zeilen** (vor der Gruppierung); **HAVING filtert aggregierte Gruppen** (nach der Gruppierung). Im \`WHERE\` darf niemals \`COUNT()\`, \`SUM()\` oder \`AVG()\` stehen!
- ⚠️ **Fehlende referenzielle Integrität bei CASCADE:** Wird eine Tabelle unüberlegt mit \`ON DELETE CASCADE\` verknüpft, kann das versehentliche Löschen eines einzelnen Datensatzes (z.B. einer Abteilung) die Löschung hunderter Datensätze (Mitarbeiter, Projekte, Geräte) kaskadierend nach sich ziehen.
- ⚠️ **Nicht-atomare Attribute:** Telefonnummern oder E-Mail-Adressen, die durch Kommata getrennt in ein einziges Textfeld geschrieben werden, verstoßen gegen die 1. NF. Suchen oder Sortieren nach einzelnen Nummern wird dadurch extrem ineffizient.`,
        exercises: [
          {
            id: "m13-ex1",
            title: "Fremdschlüssel Zweck",
            type: ExerciseType.MULTIPLE_CHOICE,
            xpReward: 15,
            multipleChoice: {
              question: "Welchem Zweck dient ein Fremdschlüssel (Foreign Key) in einer relationalen Datenbank?",
              options: [
                "Er beschleunigt Suchanfragen erheblich.",
                "Er verschlüsselt Tabelleninhalte vor unerlaubtem Zugriff.",
                "Er stellt eine logische Verknüpfung/Beziehung zu Einträgen in einer anderen Tabelle her.",
                "Er definiert die maximale Spaltenbreite eines Datensatzes."
              ],
              correctAnswerIndex: 2,
              explanation: "Ein Fremdschlüssel referenziert den Primärschlüssel einer anderen Tabelle und gewährleistet die referenzielle Integrität von Datenbeziehungen."
            }
          }
        ]
      }
    ]
  },
  {
    id: "m14-net-advanced",
    title: "14. Netzwerke und Internettechnologien [Vertiefung]",
    description: "VLANs, VPN-Tunnel (IPsec, OpenVPN, WireGuard), Firewall-Regelwerke und dynamische Routingprotokolle.",
    icon: "Network",
    lessons: [
      {
        id: "networking-advanced",
        title: "VLAN-Segmentierung & VPN-Infrastrukturen",
        description: "Netzwerkunterteilung mit 802.1Q und Absicherung durch verschlüsselte Site-to-Site VPNs.",
        contentMarkdown: `### Enterprise Netzwerk-Design

Komplexe Netze verlangen logische Separation, sichere Fernanbindung und intelligentes Routing.

#### 1. VLANs (Virtual Local Area Networks)
VLANs unterteilen ein physisches Netz (Broadcast-Domäne) auf Schicht 2 des OSI-Modells in logische Netze.
- **Vorteil:** Erhöhte Sicherheit, Reduktion von Broadcast-Stürmen und bessere logische Zuordnung (z.B. Telefonie, Buchhaltung, Gäste).
- **Standard:** **IEEE 802.1Q** fügt einen 4-Byte-VLAN-Tag in den Ethernet-Frame ein.
- **VLAN-Arten:**
  - *Tagged Port:* Weist Frames beim Senden durch einen Switch ein VLAN-Tag zu (z.B. für Uplinks zwischen Switches/Trunks).
  - *Untagged Port (Access-Port):* Für Endgeräte (PCs, Drucker), die keine VLAN-Tags deuten können. Der Switch ordnet einlaufenden Traffic fest einem VLAN-Tag zu.

#### 2. VPN (Virtual Private Network)
Sichere, verschlüsselte Tunnelung über öffentliche Netze.
- **IPsec (Internet Protocol Security):** Läuft auf Schicht 3. Sehr sicher, weit verbreitet für Standortvernetzungen (Site-to-Site). Nutzt IKEv2 zum Schlüsselaustausch.
- **WireGuard:** Modernes, extrem schnelles und schlankes Schicht-3 VPN-Protokoll mit exzellenter Performance und moderner Kryptographie.

#### 3. Dynamische Routing-Protokolle (Schicht 3)
In großen Netzen reicht statisches Routing nicht mehr aus. Wenn ein Weg ausfällt, müssen Router automatisch Ausweichrouten berechnen.

- **OSPF (Open Shortest Path First):** Ein schnelles, internes Gateway-Protokoll (**IGP**). Es basiert auf dem Link-State-Algorithmus (Dijkstra) und berechnet den kürzesten Weg anhand der Leitungsbandbreite (Metrik cost). Es teilt das Netz in logische Areas auf (Area 0 = Backbone), um Routingtabellen-Updates zu minimieren.
- **BGP (Border Gateway Protocol):** Ein Pfadvektor-Protokoll, das als externes Gateway-Protokoll (**EGP**) das Internet steuert. Es vermittelt Routen zwischen verschiedenen **Autonomen Systemen (AS)** und nutzt komplexe Richtlinien (Policies) statt bloßer technischer Metriken.`,
        exercises: [
          {
            id: "m14-ex1",
            title: "VLAN IEEE Standard",
            type: ExerciseType.MULTIPLE_CHOICE,
            xpReward: 20,
            multipleChoice: {
              question: "Unter welchem IEEE-Standard ist die VLAN-Tag-Spezifizierung im Ethernet-Frame definiert?",
              options: [
                "IEEE 802.11ac",
                "IEEE 802.3af",
                "IEEE 802.1Q",
                "IEEE 802.1X"
              ],
              correctAnswerIndex: 2,
              explanation: "IEEE 802.1Q ist der Branchenstandard für das VLAN-Tagging in Ethernet-Netzwerken."
            }
          },
          {
            id: "m14-ex2",
            title: "OSPF Routing Metrik",
            type: ExerciseType.MULTIPLE_CHOICE,
            xpReward: 20,
            multipleChoice: {
              question: "Welche Metrik beziehungsweise welchen Wert zieht das Routing-Protokoll OSPF standardmäßig heran, um den besten Weg für Datenpakete zu bestimmen?",
              options: [
                "Die Anzahl der Hops (Hop Count)",
                "Die Leitungsbandbreite (Cost)",
                "Die physikalische Kabellänge in Metern",
                "Die Auslastung der IP-Adressen im Zielsubnetz"
              ],
              correctAnswerIndex: 1,
              explanation: "OSPF ist ein Link-State-Protokoll und berechnet den besten Weg anhand der 'Cost'-Metrik. Dieser Wert ist umgekehrt proportional zur Bandbreite einer Schnittstelle (schnellere Leitung = geringere Kosten)."
            }
          },
          {
            id: "m14-ex3",
            title: "Exterior Gateway Protokoll für das Internet",
            type: ExerciseType.MULTIPLE_CHOICE,
            xpReward: 20,
            multipleChoice: {
              question: "Welches Routingprotokoll wird primär im globalen Internet eingesetzt, um Routingentscheidungen zwischen eigenständigen Autonomen Systemen (AS) von Providern zu treffen?",
              options: [
                "RIP (Routing Information Protocol)",
                "OSPF (Open Shortest Path First)",
                "BGP (Border Gateway Protocol)",
                "IEEE 802.1X"
              ],
              correctAnswerIndex: 2,
              explanation: "Das Border Gateway Protocol (BGP) ist das De-facto-Standard-EGP für das globale Internet-Routing zwischen autonomen Netzwerksystemen."
            }
          }
        ]
      }
    ]
  },
  {
    id: "m15-active-directory",
    title: "15. Active Directory und Domänen-Dienste",
    description: "Windows Active Directory Domain Services (AD DS), Domänencontroller, OUs, GPOs und NTFS-Rechte.",
    icon: "Settings2",
    lessons: [
      {
        id: "ad-gpo-architecture",
        title: "AD-Strukturen & Gruppenrichtlinien-Eskalation",
        description: "Aufbau von Active Directory-Strukturen und hierarchische Vererbung von GPOs.",
        contentMarkdown: `### Active Directory Domain Services (AD DS)

Active Directory ist die hochverfügbare, zentrale Verzeichnisdienst-Datenbank in Windows Servernetzwerken zur zentralen Verwaltung und Authentifizierung von Benutzern, Gruppen, Computern und Sicherheitsrichtlinien.

---

### Tiefergehende technische Erklärungen

#### 1. Die logische hierarchische Struktur im AD DS
- **Forest (Gesamtstruktur):** Die oberste logische Struktur- und Sicherheitsgrenze. Enthält eine oder mehrere Domänenstrukturen, die sich ein gemeinsames Schema (Schema-Definition aller AD-Objektklassen und Attribute) teilen.
- **Tree (Domänenstruktur):** Eine hierarchische Anordnung von Domänen, die einen zusammenhängenden DNS-Namensraum teilen (z.B. \`firma.intern\` und \`vertrieb.firma.intern\`).
- **Domain (Domäne):** Die administrative Grenze für Benutzerkonten, Rechnerkonten und Gruppenrichtlinien. Jede Domäne benötigt mindestens einen active **Domain Controller (DC)**, welcher die Replikation und die Kerberos-Authentifizierung (sowie LDAP-Abfragen) bereitstellt.
- **Organizational Unit (OU - Organisationseinheit):** Spezialisierte Container innerhalb einer Domäne. Sie dienen der Strukturierung (z.B. nach Abteilungen) und erlauben es uns:
  1. **Gruppenrichtlinien (GPOs)** gezielt auf bestimmte Container anzuwenden.
  2. **Verwaltungsrechte zu delegieren** (z.B. darf der Helpdesk-Mitarbeiter nur Passwörter im Container \`OU=Vertrieb\` zurücksetzen, hat aber keinen Domänen-Adminzugriff).

#### 2. Gruppenrichtlinien (GPOs - Group Policy Objects)
Gruppenrichtlinien konfigurieren Einstellungen für Benutzer und Computer zentral.

##### Die Auswertungsreihenfolge (L-S-D-OU / Eselsbrücke "Let's Start Doing Operating Units"):
GPOs werden hierarchisch in einer fixen systemischen Sequenz angewendet:
1. **L**ocal: Die lokalen Richtlinien des jeweiligen Client-Betriebssystems.
2. **S**ite: Standortrichtlinien (konfiguriert im AD für physische IP-Subnetze).
3. **D**omain: Domänenweite Richtlinien (z.B. Kennwort-Komplexität).
4. **O**rganizational **U**nit: Auf OUs verknüpfte Richtlinien (inklusive verschachtelter Unter-OUs).

*Wichtigstes Vererbungsprinzip:* **"The last writer wins."** Später ausgewertete Richtlinien überschreiben frühere! Eine GPO auf OU-Ebene überschreibt im Konfliktfall die GPO auf Domänen-Ebene.

##### Ausnahmen im Vererbungsfluss:
- **Block Inheritance (Vererbung blockieren):** Eine OU weigert sich, übergeordnete Richtlinien anzuwenden.
- **Enforced (Erzwingen):** Eine übergeordnete Richtlinie (z.B. Sicherheits-Baseline auf Domänenebene) erzwingt ihre Durchsetzung. Sie hebelt "Vererbung blockieren" auf darunterliegenden OUs aus und gewinnt immer!

---

### Best Practices aus der Praxis

1. **Das AGDLP-Prinzip (Rechtevergabe nach Microsoft Standard):**
   - **A**ccounts (Benutzerkonten) werden Mitglied von...
   - **G**lobal Groups (Globale Gruppen; sammeln Konten nach Abteilung/Rolle, z.B. \`g_Vertrieb\`). Diese werden Mitglied von...
   - **DL** (Domain Local Groups / Domänenlokale Gruppen; repräsentieren Berechtigungen, z.B. \`dl_Fileserver_Vertrieb_Read\`). Diese erhalten Zugriff auf...
   - **P**ermissions (Berechtigungen / Ressourcen, z.B. NTFS-Rechte auf Freigaben).
   *Vorteil:* Niemals Konten direkt berechtigen! Rollenänderungen finden rein durch Gruppenmitgliedschaften statt.
2. **Keine GPOs auf Standard-Containern verknüpfen:** GPOs können nicht auf die Standard-Container \`CN=Users\` oder \`CN=Computers\` verknüpft werden. Erstelle für deine Domäne immer eine saubere, strukturierte OU-Hierarchie für Benutzer und Computer.
3. **Loopback-Verarbeitungsmodus (Loopback Policy Processing):** Normalerweise gelten Computereinstellungen für Computer und Benutzereinstellungen für Benutzer. Sollen Benutzer auf Terminalservern (RDS) jedoch stark eingeschränkte Desktophintergründe und Menüs erhalten (unabhängig von ihrer normalen Büro-GPO), nutze den Loopback-Verarbeitungsmodus (im Modus *Ersetzen*), damit die Benutzer-GPO des Terminalservers die Standardbenutzer-GPO überschreibt.

---

### Häufige Fehlerquellen & IHK-Stolpersteine

- ⚠️ **Verwechslung von Sicherheitsgruppen und OUs:** OUs dienen nur der Strukturierung und GPO-Zuweisung. **Man kann einer OU keine NTFS-Berechtigungen auf Ordner zuweisen!** Das geht ausschließlich über Sicherheitsgruppen.
- ⚠️ **L-S-D-OU Reihenfolge verdrehen:** In der IHK-Szenarioanalyse wird oft gefragt, warum eine GPO-Einstellung nicht greift. Prüfe penibel, ob eine tieferliegende GPO die Einstellung überschreibt oder ob "Vererbung blockieren" aktiv ist.
- ⚠️ **Replikations-Latenz:** DCs synchronisieren GPOs und Konten in Intervallen. Richtet man ein AD-Konto ein und versucht sofort die Anmeldung am Client am anderen Standort, scheitert dies oft an der Replikationslatenz zwischen den DCs (bestimmt durch die Active Directory-Standorte und Dienste).`,
        exercises: [
          {
            id: "m15-ex1",
            title: "GPO Vererbungsreihenfolge",
            type: ExerciseType.MULTIPLE_CHOICE,
            xpReward: 20,
            multipleChoice: {
              question: "In welcher Standard-Reihenfolge werden Windows-Gruppenrichtlinien (GPOs) ausgewertet und appliziert? (Früheste zuerst)",
              options: [
                "OU -> Domäne -> Standort -> Lokal",
                "Lokal -> Domäne -> Standort -> OU",
                "Lokal -> Standort -> Domäne -> OU (L-S-D-OU)",
                "Standort -> Domäne -> OU -> Lokal"
              ],
              correctAnswerIndex: 2,
              explanation: "Die Auswertung folgt der Eselsbrücke L-S-D-OU (Local, Site, Domain, Organizational Unit). OU-Einstellungen gewinnen, da sie als letzte ausgewertet werden."
            }
          }
        ]
      }
    ]
  },
  {
    id: "m16-bash-scripting",
    title: "16. Skripten mit Bash",
    description: "Automatisierung auf Linux-Servern. Variablen, Ablaufkontrollen, Pipes und cron-Jobs in Bash.",
    icon: "Terminal",
    lessons: [
      {
        id: "bash-automations",
        title: "Shell-Variable und Pipeline-Manipulation",
        description: "Variablen deklarieren, Ausgaben umleiten und Shellskripte aufbauen.",
        contentMarkdown: `### Shell-Skripte für automatisierte Linux-Dienste

Systemintegratoren automatisieren Backups, Logfile-Auswertungen, Benutzeranlagen und Server-Deployments routinemäßig mit der **Bash (Bourne Again Shell)**.

---

### Tiefergehende technische Erklärungen

#### 1. Die Erste Zeile (Shebang)
Jedes Bash-Skript muss mit einem Shebang in der ersten Zeile beginnen, um dem Betriebssystem den konkreten Pfad des zuständigen Interpreters mitzuteilen:
\`\`\`bash
#!/bin/bash
\`\`\`

#### 2. Variablen, Argumente & Exit-Codes
In Bash gibt es keine starre Typisierung.
- **Variablendefinition:** Erfolgt **ohne** Leerzeichen neben dem Gleichheitszeichen:
  \`\`\`bash
  BACKUP_DIR="/var/backups"
  echo "Backup-Ort ist $BACKUP_DIR"
  \`\`\`
- **Kommandozeilen-Argumente:** Werden dem Skript beim Aufruf übergeben und sind nummeriert auslesbar:
  - \`$0\`: Name des ausgeführten Skripts.
  - \`$1\` bis \`$9\`: Das erste bis neunte Argument (z.B. \`./backup.sh /var/www\`).
  - \`$#\`: Anzahl der übergebenen Argumente.
- **Exit-Codes (Rückgabewerte - \`$?\`):** Jedes Kommando meldet nach Ausführung einen Status code an das OS zurück.
  - \`0\`: Prozess erfolgreich beendet (TRUE).
  - \`1\` bis \`255\`: Fehler aufgetreten (Fehlercode, FALSE). Kann im Skript gezielt mit \`exit 1\` erwidert werden.

#### 3. Eingabe- & Ausgabeumleitungen (Redirection)
Systemprozesse sprechen drei Standard-Ein/Ausgabe-Kanäle an:
- \`stdin\` (Kanal 0): Tastatur oder Pipe-Eingang.
- \`stdout\` (Kanal 1): Regulärer Ausgabekanal für Terminalmeldungen.
- \`stderr\` (Kanal 2): Fehler-Ausgabekanal für Warnungen.
Umleitungs-Operatoren:
- \`>\`: Überschreibt eine Zieldatei mit der Ausgabe (z.B. \`ls > list.txt\`).
- \`>>\`: Hängt die Ausgabe an das Ende der Zieldatei an.
- \`2>\`: Leitet ausschließlich Fehlermeldungen (Kanal 2) um.
- \`2>&1\`: Leitet Fehlermeldungen am gleichen Ort wie Kanal 1 um (z.B. \`./sync.sh > log.txt 2>&1\`).

#### 4. Unix Pipelines (Kanalisierung)
Der Operator \`|\` leitet den Standard-Ausgabekanal (\`stdout\`) eines Befehls direkt als Eingabe (\`stdin\`) an den Folgebefehl weiter:
- \`cat /var/log/nginx/access.log | grep "404" | wc -l\`: Extrahiert alle Zeilen mit "404" und zählt sie.

#### 5. Cron-Jobs (Zeitgesteuerte Aufgaben)
Automatische Skriptausführungen werden im Linux-Systemdienst über Einträge in der Crontab-Datei gesteuert. Der Tabellenaufbau lautet:
$$\text{* (Minute) } \quad \text{* (Stunde) } \quad \text{* (Tag im Monat) } \quad \text{* (Monat) } \quad \text{* (Wochentag) } \quad \text{Pfad zum Skript}$$
- *Beispiel:* \`0 2 * * * /usr/local/bin/backup.sh\` führt den Backup-Task jeden Tag um Punkt 02:00 Uhr nachts aus.

---

### Best Practices aus der Praxis

1. **Skriptberechtigungen restriktieren:** Erstelle Skripte standardmäßig ohne Ausführungsrechte. Vergebe diese gezielt per \`chmod +x mein_skript.sh\` und sichere Administrationsskripte über schreibgeschützte Benutzergruppen (z.B. \`chown root:root\`, \`chmod 700\`).
2. **Standard-Pfadsuchen absichern:** Nutze in robusten Skripten immer absolute Pfade für Systemkommandos (z.B. \`/bin/cp\` anstatt \`cp\`), um Ausführungs-Angriffe über künstlich manipulierte \`$PATH\`-Umgebungsvaribalen zu unterbinden.

---

### Häufige Fehlerquellen & IHK-Stolpersteine

- ⚠️ **Leerzeichen beim Zuweisen:** Der Fehler \`BACKUP_DIR = "/var"\` (mit Leerzeichen) führt in Bash dazu, dass das System versucht, das Kommando \`BACKUP_DIR\` mit den Parametern \`=\` und \`"/var"\` auszuführen, anstatt eine Variable zuzuweisen.
- ⚠️ **Fehlender Shebang-Fehler:** Fehlt die erste Shebang-Zeile, führt das System das Skript im Standardinterpreter der aktuellen Sitzung (z.B. \`dash\` oder \`zsh\`) aus, was bei speziellen Bash-Funktionen (wie Arrays oder Substitutions) zu seltsamen Syntaxfehlern führt.`,
        exercises: [
          {
            id: "m16-ex1",
            title: "Der Shebang",
            type: ExerciseType.MULTIPLE_CHOICE,
            xpReward: 15,
            multipleChoice: {
              question: "Welchen exakten Inhalt muss die absolut erste Zeile eines Bash-Skripts haben, um die Bash sauber als Ausführungshülle zu definieren?",
              options: [
                "#run bash",
                "#!/bin/bash",
                "// shell=bash",
                "SYSTEMD:SHELL = BASH"
              ],
              correctAnswerIndex: 1,
              explanation: "Die Zeichenkette '#!' wird als Shebang bezeichnet, gefolgt vom absoluten Pfad zur ausführbaren Binärdatei der Shell (/bin/bash)."
            }
          }
        ]
      }
    ]
  },
  {
    id: "m17-web-basics",
    title: "17. Grundlagen HTML/CSS/PHP",
    description: "Aufbau statischer Webseiten, CSS zur visuellen Gestaltung, dynamische Serverprozesse mit PHP.",
    icon: "FileText",
    lessons: [
      {
        id: "web-fundamentals",
        title: "Grundlagen moderner Webhosting-Bausteine",
        description: "Verbindung von HTML für Struktur, CSS für Design und Server-seitigem PHP Scripting.",
        contentMarkdown: `### Web-Technologien im Serverbetrieb

Als Systemadministrator hostest du Webserver (wie Apache HTTP Server, Nginx oder Microsoft IIS) und richtest die entsprechenden Laufzeitumgebungen ein. Ein solides Grundwissen über Webseiten-Funktionsweisen und Web-Server-Berechtigungen ist elementar.

---

### Tiefergehende technische Erklärungen

#### 1. Integration im Host-System: LAMP vs. LNMP
Das Fundament klassischer Web-Plattformen bilden standardisierte Technologie-Stacks:
- **LAMP-Stack:**
  - **L**inux: Das Host-Betriebssystem.
  - **A**pache: Der Webserver, welcher einklingenden HTTP-Traffic verwaltet.
  - **M**ySQL/MariaDB: Das relationale Datenbanksystem (RDBMS).
  - **P**HP: Der Übersetzer, der über das Apache-Modul (\`mod_php\`) aufgerufen wird.
- **LNMP-Stack (Nginx):**
  - **N**ginx (Engine-X): Fungiert als schneller, asynchroner Reverse-Proxy und Webserver. Er kann PHP jedoch nicht direkt interpretieren. Er leitet Anfragen stattdessen über das FastCGI-Protokoll an einen separaten Daemon weiter (**PHP-FPM** - FastCGI Process Manager).

#### 2. HTTP-Anfrage-Methoden (GET vs. POST)
- **GET-Methode:** Dient zum reinen Abrufen von Ressourcen vom Webserver. Parameter werden offen an die URL angehängt (z.B. \`test.php?id=5\`). Daten sind im Browserverlauf und den Server-Logdateien sichtbar. Ungeeignet für sensible Daten!
- **POST-Methode:** Dient zum Übertragen von Daten zum Server (z.B. Login-Formulare). Parameter werden verdeckt im Message-Body übertragen. Sicherer gegen neugierige Augen, benötigt für Verschlüsselung jedoch zwingend HTTPS (TLS).

#### 3. Wichtige HTTP-Statuscodes
HTTP-Statuscodes geben an, ob eine Anfrage erfolgreich verarbeitet werden konnte. Sie sind in fünf Klassen unterteilt:
- **2xx (Erfolgreich):** \`200 OK\` (Anfrage erfolgreich verarbeitet).
- **3xx (Umleitung):** \`301 Moved Permanently\` (Ressource dauerhaft verschoben - wichtig für SEO).
- **4xx (Client-Fehler):**
  - \`400 Bad Request\` (Syntaxfehler in Anfrage).
  - \`401 Unauthorized\` (Authentifizierung im Server-Verzeichnis fehlt).
  - \`403 Forbidden\` (Zugriff verweigert, z.B. Dateisystem-Rechte blockieren).
  - \`404 Not Found\` (Erbetene Datei existiert nicht).
- **5xx (Server-Fehler):** \`500 Internal Server Error\` (Laufzeit-Absturz im serverseitigen Skript, z.B. PHP-Syntaxfehler).

#### 4. Web-Sicherheits-Grundlagen
- **SQL-Injection (SQLi):** Angreifer schleusen SQL-Befehle über Formularfelder ein. **Abhilfe:** Verwendung von *Prepared Statements* (vorbereitete SQL-Skelette) anstelle von direkter String-Konkatenation.
- **Cross-Site Scripting (XSS):** Bösartige Skripte (JavaScript) werden in fremde Browser geschleust. **Abhilfe:** Maskieren aller Benutzereingaben bei Ausgaben im HTML per \`htmlspecialchars()\`.

---

### Best Practices aus der Praxis

1. **Rechteverwaltung auf Linux-Webservern:** Sorge für restriktive Datei- und Verzeichnisberechtigungen. Das Verzeichnis (z.B. \`/var/www/html\`) sollte dem Webserver-Systembenutzer gehören (unter Debian/Ubuntu: \`www-data\`).
   - Verzeichnisse erhalten standardmäßig **755** (Besitzer darf alles, Gruppe/Andere dürfen lesen/ausführen).
   - Dateien erhalten standardmäßig **644** (Besitzer darf lesen/schreiben, Gruppe/Andere dürfen nur lesen).
2. **Directory Browsing deaktivieren:** Standardmäßig listen Webserver den Verzeichnisinhalt auf, wenn keine \`index.html\` oder \`index.php\` existiert. Deaktiviere dies zwingend in der Server-Konfiguration (z.B. Apache: \`Options -Indexes\`), um sensible Quellcodedateien nicht offenzulegen.

---

### Häufige Fehlerquellen & IHK-Stolpersteine

- ⚠️ **PHP-Code wird im Klartext angezeigt:** Wenn nach der Installation das PHP-Modul des Webservers nicht aktiviert wurde oder der Apache-Handler für PHP-Dateien fehlt, liest der Server das \`<?php\`-Tag nicht als Programmanweisung, sondern liefert die Datei uninterpretiert aus. Passwörter und Datenbankzugänge im PHP-Skript werden dadurch im Klartext an den Browser gesendet.
- ⚠️ **Wechselwirkung von 403-Fehlern:** Wenn der Browser ein \`403 Forbidden\` meldet, liegt dies in 90% der Fälle daran, dass entweder der Web-Sicherheitsbenutzer (\`www-data\`) keine Leserechte für die angeforderte HTML/PHP-Datei hat, oder dass das Webserver-Hauptverzeichnis für den Benutzer nicht ausführbar (\`+x\`) geschaltet ist.`,
        exercises: [
          {
            id: "m17-ex1",
            title: "Laufzeitort PHP",
            type: ExerciseType.MULTIPLE_CHOICE,
            xpReward: 15,
            multipleChoice: {
              question: "Wo wird ein PHP-Skript verarbeitet, das ein Client im Webbrowser aufruft?",
              options: [
                "Direkt auf dem Mobilgerät des Benutzers (Client-seitig)",
                "Auf dem Webserver des Hostinganbieters (Server-seitig)",
                "Im DNS-Verteiler-Knotenpunkt",
                "Über einen dedizierten Proxy des Webbrowsers"
              ],
              correctAnswerIndex: 1,
              explanation: "PHP ist eine rein serverseitige Skriptsprache. Der Webserver übersetzt das Skript und liefert nur das fertige HTML/CSS an den Client aus."
            }
          }
        ]
      }
    ]
  },
  {
    id: "m18-project-mgmt",
    title: "18. Basiswissen Projektmanagement - Grundlagen der Projektarbeit",
    description: "Phasenmodelle, Meilensteine, Gantt-Diagramm, Netzplantechnik und Risikomanagement.",
    icon: "FileText",
    lessons: [
      {
        id: "project-rules-mgmt",
        title: "Projektplanung & Netzplantechnik",
        description: "Definition des kritischen Pfads und Ablaufsteuerung.",
        contentMarkdown: `### Grundpfeiler des IT-Projektmanagements

IT-Projekte haben enge Zeitlimits und finanzielle Rahmenvorgaben. Eine präzise Strukturierung sichert den Projekterfolg.

#### Der Netzplan und der kritische Pfad:
Die Netzplantechnik modelliert logische zeitliche Abhängigkeiten zwischen Teilaufgaben.
- **Kritischer Pfad (Critical Path):** Die Kette von Vorgängen, bei denen es keinerlei Pufferzeit gibt (Gesamtdauer entspricht der Mindestdauer des Großprojekts).
- **Folge von Verzögerungen:** Rutscht ein Vorgang im kritischen Pfad zeitlich ab, verschiebt sich der gesamte Projektendtermin nach hinten.

#### Darstellung im Gantt-Diagramm:
Eine zeitliche Balkendarstellung, bei welcher Aufgaben untereinander gereiht, Termindauern als horizontale Balken visualisiert und Abhängigkeiten grafisch verbunden werden.`,
        exercises: [
          {
            id: "m18-ex1",
            title: "Kritischer Pfad Def",
            type: ExerciseType.MULTIPLE_CHOICE,
            xpReward: 20,
            multipleChoice: {
              question: "Was zeichnet den 'Kritischen Pfad' in einem Projekt-Netzplan besonders aus?",
              options: [
                "Er hat die meisten ungenutzten Pufferzeiten.",
                "Er beinhaltet die teuersten Anschaffungsposten.",
                "Er enthält nur Vorgänge ohne Pufferzeit; jede Verspätung hier verzögert den Gesamtendtermin.",
                "Er kennzeichnet besonders gefährliche Serverinstallationen."
              ],
              correctAnswerIndex: 2,
              explanation: "Die Vorgänge auf dem kritischen Pfad haben Gesamtpuffer = 0. Verzögert sich ein Vorgang hier, verzögert sich das gesamte Abschlussprojekt."
            }
          }
        ]
      }
    ]
  },
  {
    id: "m19-win-server",
    title: "19. Vertiefung Windows Server",
    description: "Infrastrukturdienste auf Windows Server-Basis: DNS-Zonen, DHCP-Failover und WSUS.",
    icon: "Settings2",
    lessons: [
      {
        id: "win-server-roles",
        title: "Kerndienste: Active Directory DNS & DHCP-Failover",
        description: "Administration wichtiger Domänenservices zur automatischen Adressierung und Namensauflösung.",
        contentMarkdown: `### Windows Server Netzwerk-Services

Windows Server stellt Kernfunktionen bereit, ohne die ein strukturiertes Unternehmensnetzwerk nicht funktionsfähig wäre.

#### 1. DHCP Failover (Dynamic Host Configuration Protocol)
Automatisierte Verteilung von IP-Konfigurationen (IP, Subnetzmaske, Gateway, DNS-Server) an Clients.
- **Ausfallsicherheit:** Seit Windows Server 2012 kann DHCP als redundantes Active-Passive- oder Load-Sharing-Paar konfiguriert werden, um Single Points of Failure zu tilgen.

#### 2. Active Directory integriertes DNS (Domain Name System)
Löst menschenlesbare Hostnamen in IP-Adressen auf.
- **Integrierte Zonen:** Ermöglichen die Multi-Master-Replikation von DNS-Einträgen über die Standard AD-Datenbankreplikation. Dies vereinfacht die Rechtekonfiguration und erhöht die Redundanz dramatisch.`,
        exercises: [
          {
            id: "m19-ex1",
            title: "DNS Port",
            type: ExerciseType.MULTIPLE_CHOICE,
            xpReward: 15,
            multipleChoice: {
              question: "Über welchen Standard-Netzwerkport empfängt das Domain Name System (DNS) primär seine Namensauflösungs-Anfragen?",
              options: [
                "Port 22 (TCP/UDP)",
                "Port 53 (TCP/UDP)",
                "Port 80 (TCP)",
                "Port 389 (UDP)"
              ],
              correctAnswerIndex: 1,
              explanation: "DNS nutzt standardmäßig den Port 53, wobei einfache Anfragen primär über UDP und Zonentransfers über TCP laufen."
            }
          }
        ]
      }
    ]
  },
  {
    id: "m20-win-security",
    title: "20. IT-Sicherheit mit Windows",
    description: "Schutzmechanismen im Windows-Umfeld: Credential Guard, BitLocker, IPSec und AppLocker.",
    icon: "FolderLock",
    lessons: [
      {
        id: "win-security-hardening",
        title: "Windows-Infrastruktur abhärten & absichern",
        description: "Sicherheitshärtung auf Domänen- und Client-Ebene.",
        contentMarkdown: `### Sicherheitskomponenten in Enterprise Windows Netzen

Windows-Betriebssysteme sind Hauptangriffsziele für Ransomware und Hacking-Angriffe. Eine strukturierte Härtung ist unerlässlich.

#### Wichtige Sicherheitsfunktionen:
- **BitLocker Drive Encryption:** Festplattenverschlüsselung zum Schutz von Offline-Daten beim physischen Verlust von Notebooks. Kann an ein TPM (Trusted Platform Module) gekoppelt werden.
- **AppLocker (Software Direction):** Verhindert das Ausführen unautorisierter Executables (\`.exe\`, \`.msi\`, Skripte) auf Client-Ebene mittels Whitelisting (z.B. Erlaubnis nur aus \`C:\\Program Files\`).
- **Credential Guard:** Nutzt Virtualisierungs-basierte Sicherheit (VBS), um Anmeldeinformationen (NTLM-Hashes, Kerberos-Tickets) isoliert zu speichern. Dies verhindert Angriffe wie *Pass-the-Hash-Exploits*.`,
        exercises: [
          {
            id: "m20-ex1",
            title: "Pass-the-Hash Schutz",
            type: ExerciseType.MULTIPLE_CHOICE,
            xpReward: 20,
            multipleChoice: {
              question: "Welches Windows-Sicherheitsfeature schützt Anmeldedaten im RAM mithilfe von hardwarebasierter Virtualisierungsisolation (VBS)?",
              options: [
                "Windows Defender Firewall",
                "Windows Credential Guard",
                "BitLocker",
                "User Account Control (UAC)"
              ],
              correctAnswerIndex: 1,
              explanation: "Der Credential Guard isoliert LSA-Geheimnisse in einem virtuellen Container, auf den selbst ein kompromittierter Betriebssystem-Kernel keinen Zugriff hat."
            }
          }
        ]
      }
    ]
  },
  {
    id: "m21-linux-security",
    title: "21. IT-Sicherheit mit Linux",
    description: "Linux-Härtung: SSH Key-Authentication, iptables/nftables, SELinux und Log-Analyse mit Fail2ban.",
    icon: "FolderLock",
    lessons: [
      {
        id: "linux-sec-hardening",
        title: "SSH Server-Härtung & Paketfilterung",
        description: "Absicherung der Linux-Administrationsschnittstellen und Aufbau von IPTables Firewall-Regeln.",
        contentMarkdown: `### Linux Serversysteme abhärten

Linux Server treiben das Internet an. Ihre Standardkonfigurationen müssen vor der Inbetriebnahme manuell gehärtet werden.

#### Best-Practice-Kriterien zur SSHD-Härtung (\`/etc/ssh/sshd_config\`):
- **Port ändern:** Ändern des Standardports (22) auf einen unauffälligen Port (z.B. \`2222\`) reduziert automatisierte Botnet-Anmeldeversuche.
- **Root-Login verbieten:** \`PermitRootLogin no\` blockiert direkte administrative Logins. Nutzer müssen sich als unprivilegierte Benutzer anmelden und Zugriffsrechte via \`sudo\` eskalieren.
- **Key-basierte Authentifizierung erfordern:** \`PasswordAuthentication no\` verhindert Brute-Force-Angriffe, da ein kryptografischer privater SSH-Schlüssel zur Anmeldung benötigt wird.
- **Fail2ban einsetzen:** Überwacht Logfiles (\`/var/log/auth.log\`) und sperrt IP-Adressen via IP-Filter, die sich wiederholt fehlerhaft anmelden.`,
        exercises: [
          {
            id: "m21-ex1",
            title: "SSH Root Login verbieten",
            type: ExerciseType.MULTIPLE_CHOICE,
            xpReward: 15,
            multipleChoice: {
              question: "Welcher Parameter verhindert in der Datei /etc/ssh/sshd_config den direkten Root-Login per SSH?",
              options: [
                "AllowRootUserNo",
                "PermitRootLogin no",
                "DenyRootAccessOn",
                "DisableAdminSSHD"
              ],
              correctAnswerIndex: 1,
              explanation: "PermitRootLogin no blockiert den direkten administrativen root-Login via SSH über das Netz."
            }
          }
        ]
      }
    ]
  },
  {
    id: "m22-linux-server",
    title: "22. Linux Server",
    description: "Prozesskontrolle, Systemd-Dienste, Mount-Verfahren (`/etc/fstab`), Virtual Memory und Linux-Berechtigungsverfahren.",
    icon: "Terminal",
    lessons: [
      {
        id: "linux-permissions-re",
        title: "Rechteverwaltung chmod & chown",
        description: "Verstehe das Linux-Rechtemodell (Besitzer, Gruppe, Andere) in symbolischer und oktaler Schreibweise.",
        contentMarkdown: `### Linux Zugriffsberechtigungen (UGO-Modell)

Mehrbenutzersysteme erfordern ein kompromissloses, sicheres Rechtesystem. Unter Linux wird jedes Dateisystemobjekt (Dateien, Verzeichnisse, Sockets, Symlinks) mit drei Haupt-Kategorien (Scopes) gesteuert.

---

### Tiefergehende technische Erklärungen

#### 1. Die drei Standardschnittstellen (U-G-O)
- **u**ser (Besitzer - Owner): Der Benutzer, dem die Datei physisch gehört.
- **g**roup (Gruppe - Group): Die primäre Unix-Gruppe, die der Datei zugewiesen ist. Alle Gruppenmitglieder teilen sich diese Rechte.
- **o**thers (Andere - World): Alle restlichen Benutzer auf dem System, die weder Besitzer noch Teil der zugewiesenen Gruppe sind.

#### 2. Die Grundrechte (r, w, x) im Vergleich
Das Verhalten der Berechtigungs-Flags unterscheidet sich fundamental zwischen regulären Dateien und Verzeichnissen!

| Berechtigung | Bei einer Datei | Bei einem Verzeichnis (Ordner) |
| :--- | :--- | :--- |
| **Read (r / Wert: 4)** | Dateiinhalt auslesen (z.B. \`cat\`, \`less\`). | Ordnerinhalt auflisten (Befehl \`ls\`). Ohne x-Recht sieht man aber keine Datei-Metadaten. |
| **Write (w / Wert: 2)** | Dateiinhalt verändern (z.B. \`nano\`, Editoren). | Dateien/Unterordner im Verzeichnis erstellen, umbenennen oder löschen! |
| **Execute (x / Wert: 1)** | Datei als ausführbares Skript/Programm starten. | In das Verzeichnis hineinwechseln (\`cd\`). Zwingende Voraussetzung, um überhaupt auf Ordnerdateien zuzugreifen. |

#### 3. Oktale & Symbolische Schreibweise
- **Oktalzahl (Addition der Werte):**
  - \`7\` ($4+2+1$): Vollzugriff (\`rwx\`)
  - \`6\` ($4+2$): Lesen und Schreiben (\`rw-\`)
  - \`5\` ($4+1$): Lesen und Ausführen (\`r-x\`)
  - \`0\` ($0$): Keinerlei Berechtigungen (\`---\`)
  Beispiel: \`chmod 644 document.txt\` setzt \`rw-r--r--\` (Besitzer darf lesen+schreiben, Gruppe und Welt dürfen nur lesen).

- **Symbolischer Modus (flexible Teilanpassungen):**
  - Syntax: \`[Scope] [Operator] [Rechte-Flag]\`
  - Scopes: \`u\` (user), \`g\` (group), \`o\` (others), \`a\` (all)
  - Operatoren: \`+\` (hinzufügen), \`-\` (entfernen), \`=\` (exakt setzen)
  Beispiel: \`chmod g+w script.sh\` fügt der Gruppe das Schreibrecht hinzu, lässt alle anderen Rechte unberührt.

#### 4. Erweiterte Linux Sonderrechte (Special Permissions)
In Enterprise-Umgebungen und IHK-Prüfungen sind diese drei Sonderbits (S-Bits) absolute Pflicht:
- **SetUID (Set User ID - Oktalwert 4000):** Wird auf eine ausführbare Datei angewendet. Das Programm läuft bei Ausführung nicht mit den Rechten des startenden Benutzers, sondern **mit den Rechten des Dateibesitzers** (oft \`root\`).
  - *Sicherheitsrelevant:* Standard-Beispiel ist \`/usr/bin/passwd\` (\`rwsr-xr-x\`), damit User ihr eigenes Passwort in der root-geschützten Datei \`/etc/shadow\` ändern können.
- **SetGID (Set Group ID - Oktalwert 2000):**
  - Auf Dateien: Läuft mit Rechten der Dateigruppe.
  - Auf Verzeichnissen (Praxis-Klassiker): Neue Dateien, die in diesem Verzeichnis erstellt werden, erben automatisch die **Gruppe des Verzeichnisses** und nicht die Standardgruppe des Erstellers. Perfekt für gemeinsame Projektablageordner!
- **Sticky Bit (Oktalwert 1000):** Wird auf Verzeichnisse angewendet (\`rwxrwxrwt\` wie z.B. \`/tmp\` oder Freigabeordner). Benutzer dürfen Dateien darin **nur dann löschen**, wenn sie selbst der Besitzer der jeweiligen Datei (oder \`root\`) sind — selbst dann, wenn sie Schreibrechte auf das Verzeichnis besitzen.

---

### Best Practices aus der Praxis

1. **Das Prinzip der minimalen Rechtevergabe (Least Privilege):** Setze standardmäßig für eigene Skripte \`chmod 700\` oder \`chmod 750\` statt dem berüchtigten "Entwickler-Faulheits-Befehl" \`chmod 777\` (Vollzugriff für jeden).
2. **Kombinierter Einsatz von chown und chmod:**
   - Gehört ein Verzeichnis dem Systemdienst (z.B. Apache Webserver \`www-data\`), setze:
     \`chown -R www-data:www-data /var/www/html\`
     \`find /var/www/html -type d -exec chmod 755 {} +\` (Ordner ausführbar machen zum Betreten)
     \`find /var/www/html -type f -exec chmod 644 {} +\` (Dateien nicht ausführbar machen aus Sicherheitsgründen)
3. **Umask konfigurieren:** Die \`umask\` bestimmt die standardmäßigen Rechte neu erstellter Dateien (z.B. \`umask 0022\` blockiert Schreibrechte für Gruppe/Andere bei Dateierstellung $\rightarrow$ Standard-Dateien erhalten somit \`644\`).

---

### Häufige Fehlerquellen & IHK-Stolpersteine

- ⚠️ **Löschrechte missverstehen:** Ein häufiger Denkfehler in Prüfungen: Wenn eine Datei im Verzeichnis schreibgeschützt ist (\`chmod 400\`), kann sie ein Benutzer dennoch löschen? **Ja!** Das Löschrecht einer Datei wird ausschließlich über das **Schreibrecht (w) des übergeordneten Verzeichnisses** gesteuert, nicht über die Rechte der Datei selbst!
- ⚠️ **Das unlesbare Verzeichnis:** Weist man einem Ordner nur Lese- (\`r\`), aber kein Ausführungsrecht (\`x\`) zu, kann man zwar per \`ls\` den Inhalt auflisten, aber man kann nicht mittels \`cd\` in den Ordner wechseln und auch keine Unterdateien lesen.
- ⚠️ **SetUID Missbrauch:** Unüberlegte Vergabe des SetUID-Bits auf System-Editoren oder Skripte erlaubt Angreifern eine sofortige Eskalation zum \`root\`-Benutzer (Privilege Escalation).`,
        exercises: [
          {
            id: "m22-term-ex1",
            title: "Backup Skripte berechtigen",
            type: ExerciseType.LINUX_TERMINAL,
            terminal: {
              description: "Du hast ein Backupskript erhalten unter `/home/administrator/backup.sh`. Gib dem Besitzer vollen Zugriff (rwx) und allen anderen Benutzern auf dem System keinerlei Rechte (Symbolisch oder Oktal).",
              initialDirectory: "/home/administrator",
              initialFiles: {
                "/home/administrator/backup.sh": "#!/bin/bash\ntar -czf /backup/sys.tar.gz /etc"
              },
              helpText: "Benutze den Befehl 'chmod 700 backup.sh' oder 'chmod u=rwx,go= backup.sh'.",
              expectedState: {
                fileContentRegex: {
                  "/home/administrator/backup.sh": "bin/bash"
                },
                commandRun: "chmod"
              },
              successMessage: "Hervorragend! Das Backup-Skript ist jetzt sicher geschützt und nur für den Besitzer ausführbar."
            },
            xpReward: 30
          }
        ]
      }
    ]
  },
  {
    id: "m23-db-programming",
    title: "23. Datenbanken und Programmieren",
    description: "Datenbankbeziehungen herstellen. Joins (Inner, Left, Right), Primärschlüssel-Konzepte und XML/JSON-Schnittstellen.",
    icon: "FileText",
    lessons: [
      {
        id: "db-joins",
        title: "SQL JOINS & ACID-Prinzip",
        description: "Daten aus mehreren Tabellen zusammenführen und relationale Transaktionssicherheit garantieren.",
        contentMarkdown: `### Datenbankoperationen für Fortgeschrittene

Im Alltag werden Daten selten aus nur einer einzigen Tabelle abgefragt. Dazu nutzen wir JOINs.

#### Die wichtigsten SQL Join-Typen:
- **INNER JOIN:** Liefert nur die Zeilen zurück, bei denen es in **beiden** verknüpften Tabellen eine Übereinstimmung gibt.
- **LEFT (OUTER) JOIN:** Liefert alle Zeilen der linken Tabelle, ergänzt um passende Treffer der rechten Tabelle. Gibt es rechts keine Treffer, wird dort \`NULL\` eingesetzt.
- **RIGHT (OUTER) JOIN:** Das genaue Spiegelbild des Left Joins.

#### Die ACID-Eigenschaften von Transaktionen:
Um Datenkonsistenz bei Fehlversuchen oder Systemabstürzen zu sichern, müssen relationale DBMS (wie PostgreSQL, MySQL) transaktionssicher sein:
- **A**tomicity (Atomarität / Ganz-oder-gar-nicht-Prinzip)
- **C**onsistency (Konsistenz)
- **I**solation (Isolation / Transaktionen stören sich nicht gegenseitig)
- **D**urability (Dauerhaftigkeit / Daten bleiben nach Commit persistent erhalten)`,
        exercises: [
          {
            id: "m23-ex1",
            title: "ACID Prinzip",
            type: ExerciseType.MULTIPLE_CHOICE,
            xpReward: 20,
            multipleChoice: {
              question: "Welches Prinzip der ACID-Eigenschaften garantiert, dass eine Datenbanktransaktion entweder vollständig oder überhaupt nicht ausgeführt wird?",
              options: [
                "Consistency (Konsistenz)",
                "Atomicity (Atomarität)",
                "Durability (Dauerhaftigkeit)",
                "Isolation (Isolation)"
              ],
              correctAnswerIndex: 1,
              explanation: "Atomicity ('Atomarität') stellt sicher, dass bei einem Abbruch alle bisher vorgenommenen Änderungen zurückgenommen werden (Rollback), damit kein korrupter Teilzustand verbleibt."
            }
          }
        ]
      }
    ]
  },
  {
    id: "m24-fisi-project",
    title: "24. Projekt nach Muster der IHK für IT-Umschulungen",
    description: "Praktische Detailvorbereitung auf das Abschlussprojekt. Projektantrag verfassen und Zeitplanung (40 Stunden).",
    icon: "FileText",
    lessons: [
      {
        id: "fisi-project-rules",
        title: "IHK Projektrichtlinien & Struktur",
        description: "Verstehe den Ablauf, die Zeitplanung (40 Stunden) und die formellen Anforderungen an deinen Projektantrag.",
        contentMarkdown: `### Der IHK Projektantrag für Fachinformatiker (Systemintegration)

Das betriebliche Abschlussprojekt ist das Herzstück deiner Abschlussprüfung Teil 2. Als Fachinformatiker für Systemintegration beträgt die maximale Bearbeitungszeit **40 Stunden** (seit der neuen Verordnung).

#### Kriterien für ein erfolgreiches Projekt
Das Projekt muss einen **komplexen, qualifizierten Arbeitsauftrag** darstellen. Ein reines \"Nach-Klick-Anleitung\"-Projekt wie das bloße Installieren eines Windows Servers wird von der IHK abgelehnt.
Es erfordert:
- **Eigene Entscheidungsleistungen:** Vergleich von verschiedenen Systemen (z.B. Kosten-Nutzen-Analyse, Nutzwertanalyse, Make-or-Buy-Entscheidung).
- **Wirtschaftliche Aspekte:** Kostenkalkulation, Amortisationsrechnung oder TCO.
- **Fachliche Tiefe:** z.B. komplexe Firewall-Regelwerke, Automatisierung mit Ansible, VPN-Infrastrukturen, Cloud-Modelle.

#### Typischer Zeitplan (40 Stunden Richtlinie)
Eine bewährte Aufteilung der 40 Stunden sieht wie folgt aus:
1. **Definitions- und Planungsphase:** ca. 8-10 Stunden (Ist-Analyse, Soll-Konzept, Nutzwertanalyse, Kostenplanung)
2. **Realisisierung / Implementierung:** ca. 14-16 Stunden (Installation, Konfiguration, Systemintegration)
3. **Test- und Qualitätsphase:** ca. 4-6 Stunden (Soll/Ist-Vergleich, Funktionstests)
4. **Projektdokumentation:** ca. 8 Stunden (Abfassen des Pflichtenhefts und der Kundendokumentation)`,
        exercises: [
          {
            id: "m24-ex1",
            title: "Projektbearbeitungszeit kennen",
            type: ExerciseType.MULTIPLE_CHOICE,
            xpReward: 15,
            multipleChoice: {
              question: "Wie hoch ist die maximale Bearbeitungszeit für das betriebliche Projekt in der Ausbildung für Fachinformatiker für Systemintegration (FISI)?",
              options: [
                "35 Stunden",
                "40 Stunden",
                "70 Stunden",
                "80 Stunden"
              ],
              correctAnswerIndex: 1,
              explanation: "Seit der Neuordnung von 2020 beträgt die Projektzeit einheitlich 40 Stunden für die Fachinformatiker Berufsrichtungen."
            }
          }
        ]
      },
      {
        id: "fisi-project-planner-redirect",
        title: "Interaktiver Projektantrags-Drafter",
        description: "Schreibe deinen IHK Projektantrag direkt hier und lasse ihn automatisiert auf IHK-Kriterien und formelle Anforderungen prüfen.",
        contentMarkdown: `### Entwirf deinen eigenen IHK-Projektantrag

Verwende das interaktive Formular im Reiter **"IHK Planer"** in der Hauptleiste, um deinen Projektantrag zu strukturieren!

#### Die Kernbereiche eines IHK-Antrags:
1. **Thema des Projekts:** Präzise, aussagekräftig (z.B. *\"Implementierung einer automatisierten Backup-Infrastruktur auf Basis von Bacula in der Entwicklungs-DMZ\"*).
2. **Ist-Analyse:** Wie sieht die aktuelle IT-Landschaft aus? Welche Probleme existieren?
3. **Soll-Konzept & Projektziele:** Was soll am Ende das Ergebnis sein? Welche Verbesserungen treten ein?
4. **Phasen- und Zeitplanung:** Aufschlüsselung der 40 Stunden.
5. **Wirtschaftlichkeit:** Welche kaufmännischen Entscheidungen triffst du?

Klicke im Hauptmenü auf den Reiter **IHK Planer**, um deinen Entwurf einzureichen und ein Prüfungsstempel-Gutachten abzurufen.`,
        exercises: []
      }
    ]
  },
  {
    id: "m25-interactive-web",
    title: "25. Interaktive Gestaltung von Webseiten mit Datenbankanbindung",
    description: "Datenbankgestützte Webanwendungen erstellen. PHP-PDO Schnittstelle, SQL-Injections vermeiden und CRUD-Prinzip.",
    icon: "Network",
    lessons: [
      {
        id: "web-db-binding",
        title: "Datenbankanbindungen & SQL-Injection Schutz",
        description: "Sichere Webseiten-Interaktionen mittels Prepared Statements und PHP PDO.",
        contentMarkdown: `### Sichere Datenbankanbindung im Web-Frontend

Wenn Web-Formulare Daten an eine sql-gestützte Datenbank schicken, drohen schwerwiegende Sicherheitsrisiken durch manipulative Eingaben.

#### Das SQL-Injection-Problem:
Soll ein Nutzername abgefragt und ungesichert per String-Kombination in SQL geworfen werden:
\`\`\`sql
-- Gefährlich!
SELECT * FROM users WHERE username = '\'\` + INPUT + \`\'';
\`\`\`
Gibt ein Angreifer als Name \`admin' OR '1'='1\` ein, manipuliert er das logische Abfrageergebnis und umgeht die Passworteingabe.

#### Die Abwehrmaßnahme: Prepared Statements (Vorbereitete Abfragen)
Schnittstellen wie PHP PDO trennen SQL-Anweisung und Nutzdaten strikt voneinander. Der Datenbankserver kompiliert das SQL-Skelett vorab. Parameter werden getrennt als reine Werte gebunden, sodass schädlicher Code niemals ausgeführt werden kann.`,
        exercises: [
          {
            id: "m25-ex1",
            title: "Prepared Statements Nutzen",
            type: ExerciseType.MULTIPLE_CHOICE,
            xpReward: 20,
            multipleChoice: {
              question: "Mit welchem Verfahren schützt man Webapplikationen am sichersten gegen manipulatives Einschleusen von SQL-Befehlen (SQL Injections)?",
              options: [
                "Nutzung von unverschlüsseltem HTTP",
                "Einsatz von Prepared Statements (vorbereiteten Abfragen)",
                "Regelmäßiges Löschen des Webserver-Caches",
                "Erweiterung des Webseiten-Portfolios in CSS"
              ],
              correctAnswerIndex: 1,
              explanation: "Prepared Statements trennen Anweisungslogik und Eingabevariablen strikt, wodurch Benutzereingaben niemals als SQL-Programmcode interpretiert werden."
            }
          }
        ]
      }
    ]
  },
  {
    id: "m26-security-holes",
    title: "26. IT-Sicherheitslücken identifizieren",
    description: "Netzwerkscans mit nmap, Verwundbarkeiten (CVEs, CVSS-Skala) und Gegenmaßnahmen.",
    icon: "FolderLock",
    lessons: [
      {
        id: "vulnerabilities-scans",
        title: "Netzwerkaufklärung & CVE/CVSS Einstufung",
        description: "Scannen offener Ports mit nmap und systematisches Bewerten von Softwaresicherheitslücken.",
        contentMarkdown: `### Schwachstellen-Scans & Sicherheitsanalyse

Ein wesentlicher Teil deiner Administrationsaufgaben ist das proaktive Aufdecken von Sicherheitslücken in deinem eigenen Netzwerk.

#### Port-Scanning mit Nmap:
Nmap sendet Testpakete an IP-Adressen und wertet die Antworten aus, um den Status von Netzwerkports festzustellen:
- **Open:** An dem Port lauscht ein aktiver Dienst (potenzielles Einfallstor).
- **Closed:** Port empfängt Pakete, aber kein Dienst ist aktiv.
- **Filtered:** Eine Firewall filtert Pakete weg; der Port-Status kann nicht eindeutig eruiert werden.

#### Sicherheitsbewertung:
- **CVE (Common Vulnerabilities and Exposures):** Eine eindeutige Kennung für eine bekannte Sicherheitslücke (z.B. \`CVE-2021-44228\` für Log4j).
- **CVSS (Common Vulnerability Scoring System):** Ein Industriestandard zur Einstufung des Schweregrads von Schwachstellen auf einer Skala von **0.0 (unbedeutend)** bis **10.0 (kritisch)**.`,
        exercises: [
          {
            id: "m26-ex1",
            title: "CVSS Skala",
            type: ExerciseType.MULTIPLE_CHOICE,
            xpReward: 15,
            multipleChoice: {
              question: "Was beschreibt ein CVSS Score-Wert von 9.8 bei einer neu gemeldeten Software-Sicherheitslücke?",
              options: [
                "Sehr geringer Schweregrad; Patch kann aufgeschoben werden.",
                "Kritischer Schweregrad; birgt ein extrem hohes Sicherheitsrisiko und muss umgehend behoben werden.",
                "Einen Fehler in der internen Software-Lizensierung.",
                "Die prozentuale Serverauslastung während eines Backups."
              ],
              correctAnswerIndex: 1,
              explanation: "Das CVSS-System bewertet Sicherheitsrisiken von 0 bis 10. Werte ab 9.0 gelten als kritisch (Critical) und erfordern unverzügliche Schadensminimierung."
            }
          }
        ]
      }
    ]
  },
  {
    id: "m27-powershell",
    title: "27. Skripten mit Powershell",
    description: "Automatisierte Systemverwaltung unter Windows. Cmdlets, Pipeline (Objekt-basiert) und Skriptausführung.",
    icon: "Terminal",
    lessons: [
      {
        id: "powershell-basics",
        title: "Einführung in PowerShell Cmdlets & Objekte",
        description: "Windows-Zentralverwaltung über objektorientierte Shell-Kommandos.",
        contentMarkdown: `### Windows PowerShell für Systemintegratoren

Im Gegensatz zur textbasierten Linux-Bash ist Microsofts **PowerShell** eine **objektorientierte** Befehlszeilen-Shell und Skriptsprache basierend auf .NET.

#### Aufbau von Cmdlets:
Kommandos folgen stets einer einheitlichen **Verb-Nomen** Syntax:
- \`Get-Service\`: Ruft den Status von lokalen Windows-Diensten ab.
- \`Start-Service -Name "wuauserv"\`: Startet den Windows-Update-Dienst.
- \`New-ADUser\`: Erstellt einen neuen Active Directory Benutzer.

#### Die PowerShell-Pipeline:
Da PowerShell Objekte statt reinen Textes über die Pipeline (\`|\`) sendet, kannst du direkt auf Attribute zugreifen, ohne komplexe Textfilter (wie sed, awk oder grep) schreiben zu müssen:
\`\`\`powershell
Get-Process | Where-Object {$_.CPU -gt 10} | Stop-Process
\`\`\`\nDies findet alle Prozesse mit mehr als 10 Sekunden CPU-Leistung und beendet diese sofort.`,
        exercises: [
          {
            id: "m27-ex1",
            title: "Powershell Syntax",
            type: ExerciseType.MULTIPLE_CHOICE,
            xpReward: 15,
            multipleChoice: {
              question: "Welchem Namensschema folgen PowerShell-Befehle (Cmdlets) im Standard?",
              options: [
                "Nomen_Verb (z.B. Service_Get)",
                "Verb-Nomen (z.B. Get-Service)",
                "reine UNIX-Kurzbefehle (z.B. ls, cd, rm)",
                "CamelCase Klassenaufrufe"
              ],
              correctAnswerIndex: 1,
              explanation: "PowerShell Cmdlets nutzen ein striktes Verb-Nomen Trennungsschema (z.B. Restart-Computer), um die Lesbarkeit und Erlernbarkeit zu maximieren."
            }
          }
        ]
      }
    ]
  },
  {
    id: "m28-python-backend",
    title: "28. Backendprogrammierung mit Python",
    description: "Python-Syntax, Datenstrukturen, Dateiverarbeitung und die Erstellung minimaler REST-APIs mit Flask.",
    icon: "Terminal",
    lessons: [
      {
        id: "python-backend-apis",
        title: "Python-Grundlagen & REST APIs",
        description: "Python-Skripte schreiben und eine Web-API aufbauen.",
        contentMarkdown: `### Python im Sysadmin-Betrieb

Python ist wegen seiner klaren Syntax und riesigen Bibliotheksauswahl die beliebteste Skriptsprache für Plattform-Automatisierung, KI-Anbindung und Web-Backends.

#### Wichtige Syntax-Regel:
Python verzichtet auf geschweifte Klammern für Codeblöcke. Gruppierungen werden **ausschließlich über die Einrückung (Indentation)** gesteuert.

#### Web-Backend mit Flask:
Flask ist ein extrem leichtgewichtiges Mikro-Framework zur Bereitstellung von Netzwerk-Schnittstellen (REST-APIs):
\`\`\`python
from flask import Flask, jsonify
app = Flask(__name__)

@app.route('/api/status', methods=['GET'])
def get_status():
    return jsonify({"status": "running", "server": "srv-python01"})

if __name__ == '__main__':
    app.run(port=5000)
\`\`\`\nDas Decorator-Tag \`@app.route\` definiert dabei die URL-Schnittstelle.`,
        exercises: [
          {
            id: "m28-ex1",
            title: "Python Kontrollfluss",
            type: ExerciseType.MULTIPLE_CHOICE,
            xpReward: 15,
            multipleChoice: {
              question: "Wie werden zusammengehörige Codeblöcke (z.B. innerhalb von Schleifen oder IF-Verzweigungen) in Python abgegrenzt?",
              options: [
                "Durch geschweifte Klammern { ... }",
                "Durch Einrückung (Indentation / Whitespace)",
                "Durch schließende Zeichen wie END_IF oder END_LOOP",
                "Ausschließlich durch Semikolons am Zeilenende"
              ],
              correctAnswerIndex: 1,
              explanation: "Python nutzt konsequent Einrückungen (üblicherweise 4 Leerzeichen) zur visuellen und logischen Festlegung von Codeblöcken."
            }
          }
        ]
      }
    ]
  },
  {
    id: "m29-internship-begin",
    title: "29. Praktikum (Beginn der mehrteiligen Praxisphase im Unternehmen)",
    description: "Verhalten im Betrieb, Dokumentation der täglichen Arbeit und strukturierte Integration in reale IT-Strukturen.",
    icon: "Award",
    lessons: [
      {
        id: "internship-start",
        title: "Einstieg im IT-Betrieb & Berichtsheftführung",
        description: "Rechte, Pflichten und organisatorisches Fundament der betrieblichen Praxisphase.",
        contentMarkdown: `### Einstieg in die betriebliche Praxisphase

Mit dem Start des Praktikums wendest du dein theoretisches Schulwissen das erste Mal unter realen Live-Bedingungen in einem Partnerunternehmen an.

#### Rechtliche Pflichten des Auszubildenden:
- **Nachweispflicht (Berichtsheft):** Das ordnungsgemäße Führen des Ausbildungsnachweises (Berichtsheft) ist Zulassungsvoraussetzung für die IHK-Abschlussprüfung!
- **Schweigepflicht:** Geschäftsgeheimnisse, sensible Kundendaten und Zugangsdaten deines Praktikumsbetriebes dürfen unter keinen Umständen nach außen dringen.
- **Sorgfaltspflicht:** Sorgsamer Umgang mit der überlassenen Hardware, den Werkzeugen im Rollout-Raum und den Test-VMs.`,
        exercises: [
          {
            id: "m29-ex1",
            title: "Zulassungsvoraussetzung",
            type: ExerciseType.MULTIPLE_CHOICE,
            xpReward: 15,
            multipleChoice: {
              question: "Welcher Nachweis muss zwingend lückenlos ausgefüllt und unterschrieben vorliegen, um von der IHK zur Abschlussprüfung zugelassen zu werden?",
              options: [
                "Ein lückenloses Berichtsheft (Ausbildungsnachweis)",
                "Die Notenbestätigung aller theoretischen Klassenarbeiten",
                "Das polizeiliche Führungszeugnis",
                "Eine schriftliche Bestätigung des Cloud-Rechenzentrums"
              ],
              correctAnswerIndex: 0,
              explanation: "Das Führen des Berichtshefts ist gesetzlich vorgeschrieben und stellt eine formale Zulassungsvoraussetzung zur IHK-Prüfung dar."
            }
          }
        ]
      }
    ]
  },
  {
    id: "m30-prep-part1",
    title: "30. Prüfungsvorbereitung für gestreckte IHK-Prüfung Teil 1",
    description: "Vorbereitung auf die schriftliche Prüfung Teil 1 (ehemals Zwischenprüfung): Hard- und Software, Vernetzung, Betriebswirtschaft.",
    icon: "Award",
    lessons: [
      {
        id: "ihk-part1-prep",
        title: "Taktik und Kernthemen für die Prüfung Teil 1",
        description: "Optimale Punkteausnutzung, typische IHK Fragestellungen zu RAID-Berechnungen und Stromkosten.",
        contentMarkdown: `### Vorbereitung auf die Prüfung Teil 1 (Gestreckte Abschlussprüfung)

Die schriftliche Prüfung Teil 1 geht mit **20%** in dein Gesamtergebnis ein. Sie findet meist nach dem ersten und zweiten Ausbildungsjahr statt und betrifft alle IT-Berufe gleichermaßen.

---

### Kernthema 1: Stromverbrauch & kaufmännische Energiekosten-Kalkulation
Die IHK fordert sehr häufig die Berechnung der Leistungsaufnahme eines IT-Systems über einen bestimmten Zeitraum (z.B. 36 Monate) und die Bewertung der Betriebskosten.

#### Die Formel zur Energieberechnung:
$$E = P \times t$$
- $E$: Energie in Kilowattstunden (kWh)
- $P$: Leistung des Geräts in Kilowatt (kW) (Achtung: Watt in Kilowatt umrechnen! $1 \\text{ kW} = 1000 \\text{ W}$)
- $t$: Zeitspanne in Stunden (h)

#### Schritt-für-Schritt-Vorgehensweise:
1. **Leistung umrechnen:** Liegt die Leistungsaufnahme eines Servers bei $350 \\text{ W}$, teile sie durch 1000:
   $$350 \\text{ W} = 0,35 \\text{ kW}$$
2. **Betriebsstunden ermitteln:** Läuft das System im Dauerbetrieb ($24/7$) über 3 Jahre (36 Monate):
   $$24 \\text{ Std/Tag} \times 365 \\text{ Tage/Jahr} \times 3 \\text{ Jahre} = 26.280 \\text{ Stunden}$$
3. **Energieverbrauch berechnen:**
   $$E = 0,35 \\text{ kW} \times 26.280 \\text{ h} = 9.198 \\text{ kWh}$$
4. **Stromkosten kalkulieren:** Bei einem Strompreis von $0,38$ €/kWh:
   $$\\text{Kosten} = 9.198 \\text{ kWh} \times 0,38 \\text{ €/kWh} = 3.495,24 \\text{ €}$$

---

### Kernthema 2: Datenübertragungszeit & Bandbreiten-Kalkulation
Die Umrechnung zwischen Bytes (Speicherplatz) und Bits (Datenübertragungsrate) ist die Fehlerquelle Nummer Eins in IHK-Prüfungen.

#### Wichtige Grundregeln:
- **Datenmengen (Dateigrößen):** Werden meist in Byte angegeben (z.B. Megabyte $\\text{MB}$, Gigabyte $\\text{GB}$, Terabyte $\\text{TB}$).
- **Datenraten (Geschwindigkeit):** Werden in Bit angegeben (z.B. Megabit pro Sekunde $\\text{Mbit/s}$, Gigabit pro Sekunde $\\text{Gbit/s}$).
- Umrechnung: **$1 \\text{ Byte} = 8 \\text{ Bit}$**.

#### IHK-Umrechnungsfaktor (Dezimal vs. Binär):
Die IHK gibt in der Regel an, ob dezimal ($1 \\text{ KB} = 1000 \\text{ Byte}$) oder binär ($1 \\text{ KiB} = 1024 \\text{ Byte}$) gerechnet werden soll. Achte penibel auf die Aufgabenstellung!
Zusätzlich fordert die IHK oft das Einberechnen eines **Protokoll-Overheads** (z.B. 10% oder 15% für TCP/IP Header), welcher die Gesamtübertragungszeit erhöht!

#### Beispielrechnung mit 10% Protokoll-Overhead:
- Zu übertragen: Eine Datei mit einer Größe von **$180 \\text{ GB}$**.
- Datenübertragungsrate (Bandbreite) der Leitung: **$100 \\text{ Mbit/s}$** effektiv.
- Schritt 1: Datei von Byte in Bit umrechnen:
  $$180 \\text{ GB} \times 8 = 1440 \\text{ Gbit} = 1.440.000 \\text{ Mbit}$$
- Schritt 2: Protokoll-Overhead von 10% hinzurechnen (Faktor $1,1$):
  $$1.440.000 \\text{ Mbit} \times 1,1 = 1.584.000 \\text{ Mbit} \\text{ (inkl. Overhead)}$$
- Schritt 3: Zeit berechnen (Teilen durch Datenrate):
  $$t = \frac{1.584.000 \\text{ Mbit}}{100 \\text{ Mbit/s}} = 15.840 \\text{ Sekunden}$$
- Schritt 4: In Stunden umrechnen (durch 3600 teilen):
  $$\\text{Zeit in Stunden} = \frac{15.840}{3600} = 4,4 \\text{ Stunden} \\text{ (entspricht 4 Std. und 24 Min.)}$$

---

### Kernthema 3: RAID-Verfahren & Netto-Kapazitätsberechnung
Immer wieder gefragt sind RAID-Systeme, bei denen ein Teil der Plattenkapazität für Redundanz verwendet wird.

- **RAID 0 (Striping):** Keine Redundanz, maximale Performance. Netto-Kapazität: $n \times c$.
- **RAID 1 (Mirroring):** Einfache Spiegelung. Netto-Kapazität: $\frac{1}{2} \times (n \times c)$ (bzw. einfach Kapazität einer Platte bei 2 Platten).
- **RAID 5 (Parity):** Verteilt Paritätsblöcke. Netto-Kapazität: $(n - 1) \times c$. Ausfalltoleranz: Maximal 1 beliebige Festplatte.
- **RAID 6 (Double Parity):** Doppelte Parität. Netto-Kapazität: $(n - 2) \times c$. Ausfalltoleranz: Bis zu 2 beliebige Festplatten.
- **RAID 10 (1+0):** Kombiniert Spiegelung und Striping. Netto-Kapazität: $\frac{n}{2} \times c$.
- **Hot-Spare-Festplatte:** Eine im System ungenutzte Reserveplatte ("schlafende Platte"), die erst bei einem Defekt automatisch einspringt. **Sie trägt niemals zur Netto-Nutzkapazität bei!**`,
        exercises: [
          {
            id: "m30-ex1",
            title: "RAID 5 Kapazität berechnen",
            type: ExerciseType.MULTIPLE_CHOICE,
            xpReward: 20,
            multipleChoice: {
              question: "Du installierst ein RAID-5 System bestehend aus 4 SAS-Festplatten mit je 4 Terabyte Kapazität. Wie viel nutzbarer Speicherplatz (Nutzdatenkapazität) steht dir netto zur Verfügung?",
              options: [
                "4 Terabyte",
                "8 Terabyte",
                "12 Terabyte",
                "16 Terabyte"
              ],
              correctAnswerIndex: 2,
              explanation: "Die Formel für ein RAID-5 lautet (n - 1) x Festplattenkapazität. Bei 4 Platten à 4 TB ist die Rechnung: (4 - 1) x 4 TB = 12 TB. Eine Festplattenkapazität geht für Paritätsdaten verloren."
            }
          },
          {
            id: "m30-ex2",
            title: "Betriebskosten (TDP) kalkulieren",
            type: ExerciseType.MULTIPLE_CHOICE,
            xpReward: 25,
            multipleChoice: {
              question: "Ein Rack-Server hat eine durchschnittliche Leistungsaufnahme von 250 Watt und läuft im Dauerbetrieb (24 Stunden am Tag, 365 Tage im Jahr). Die Stromkosten betragen 0,40 Euro pro Kilowattstunde (kWh). Wie hoch sind die Energiekosten dieses Servers über eine geplante Laufzeit von exakt 3 Jahren?",
              options: [
                "1.412,40 Euro",
                "2.628,00 Euro",
                "3.153,60 Euro",
                "876,00 Euro"
              ],
              correctAnswerIndex: 1,
              explanation: "Rechnung: 250 Watt = 0,25 kW. Betriebsstunden pro Jahr: 24 Std x 365 Tage = 8.760 h. Für 3 Jahre: 8.760 h x 3 = 26.280 h. Energieverbrauch gesamt: 0,25 kW x 26.280 h = 6.570 kWh. Gesamtkosten: 6.570 kWh x 0,40 €/kWh = 2.628,00 Euro."
            }
          },
          {
            id: "m30-ex3",
            title: "Backup-Transferzeit berechnen",
            type: ExerciseType.MULTIPLE_CHOICE,
            xpReward: 25,
            multipleChoice: {
              question: "Eine differenzielle Backup-Datei von 45 Gigabyte (GB) soll über eine WAN-Schnittstelle mit einer stabilen, effektiven Übertragungsrate von 40 Mbit/s übertragen werden. Es ist ein pauschaler Leitungs- und Protokoll-Overhead von 10% einzukalkulieren. Wie viele Stunden dauert die Übertragungszeit dieser Backup-Datei (Rechne mit 1 GB = 1.000 MB)?",
              options: [
                "2,5 Stunden",
                "2,75 Stunden",
                "11,0 Stunden",
                "22,0. Stunden"
              ],
              correctAnswerIndex: 1,
              explanation: "Schritt 1: 45 GB in Megabyte (dezimal): 45 GB x 1.000 = 45.000 MB. Schritt 2: In Megabit umrechnen: 45.000 MB x 8 Bit/Byte = 360.000 Megabit. Schritt 3: 10% Protokoll-Overhead dazurechnen: 360.000 Megabit x 1,10 = 396.000 Megabit. Schritt 4: Übertragungszeit in Sek.: 396.000 Megabit / 40 Mbit/s = 9.900 Sekunden. Schritt 5: In Stunden: 9.900 s / 3.600 s/Std. = 2,75 Stunden (entspricht 2 Std. 45 Min.)."
            }
          },
          {
            id: "m30-ex4",
            title: "RAID 10 mit Hot-Spare",
            type: ExerciseType.MULTIPLE_CHOICE,
            xpReward: 20,
            multipleChoice: {
              question: "Für eine Virtualisierungsplattform beschaffst du 7 baugleiche NVMe-SSDs zu je 2 Terabyte Speicherkapazität. Du richtest ein RAID-10 System mit einer zusätzlichen Hot-Spare-SSD ein (die Hot-Spare-SSD wird physisch verbaut, um bei einem Laufwerksausfall direkt und vollautomatisch einzuspringen). Über welche Netto-Nutzkapazität verfügt dieses Speichersubsystem nach der Einrichtung?",
              options: [
                "12 Terabyte",
                "8 Terabyte",
                "6 Terabyte",
                "14 Terabyte"
              ],
              correctAnswerIndex: 2,
              explanation: "Die Hot-Spare-SSD ist ein ruhendes Reserve-Laufwerk und trägt nicht zur aktiven Speicherkapazität bei. Es verbleiben 6 SSDs für das aktive RAID-10. Beim RAID-10 wird die Netto-Kapazität berechnet durch (n / 2) x c (Hälfte ist Redundanz). Bei 6 aktiven Platten lautet die Rechnung: (6 / 2) x 2 TB = 3 x 2 TB = 6 Terabyte Nutzkapazität."
            }
          }
        ]
      }
    ]
  },
  {
    id: "m31-prep-part2",
    title: "31. Prüfungsvorbereitung für gestreckte IHK-Prüfung Teil 2",
    description: "Fokus auf die zweiteilige schriftliche Abschlussprüfung (Teil 2) und die IHK-Gewichtungen der Prüfungsbereiche.",
    icon: "Award",
    lessons: [
      {
        id: "ihk-part2-structure",
        title: "Gewichtungen der Abschlussprüfung Teil 2",
        description: "Wie sich deine Endnote als Fachinformatiker für Systemintegration exakt zusammensetzt.",
        contentMarkdown: `### Das IHK Bewertungsschema im Detail

Die gestreckte Abschlussprüfung Teil 2 entscheidet über dein Bestehen und deine Abschlussnote. Sie setzt sich aus schriftlichen Klausuren und der praktischen Projektarbeit zusammen.

#### Gewichtung der Prüfungselemente im Teil 2:
1. **Planung und Realisierung eines IT-Systems (Projektarbeit):** Macht satte **50%** der Gesamtnote aus!
   - Gliedert sich auf in: *Dokumentation* (50%) und *Präsentation inkl. Fachgespräch* (50%).
2. **Schriftliche Prüfungsbereiche (Teil 2) - insgesamt 30%:**
   - *Planen eines IT-Systems (Schriftlich):* 10%
   - *Betreiben eines IT-Systems (Schriftlich):* 10%
   - *Wirtschafts- und Sozialkunde (WISO):* 10%

*(Anmerkung: Die restlichen 20% liefert das Ergebnis der Prüfung Teil 1.)*`,
        exercises: [
          {
            id: "m31-ex1",
            title: "Gewichtung Abschlussarbeit",
            type: ExerciseType.MULTIPLE_CHOICE,
            xpReward: 15,
            multipleChoice: {
              question: "Wie hoch ist der prozentuale Anteil der betrieblichen Projektarbeit (Dokumentation + Präsentation/Fachgespräch) am Gesamtergebnis der Ausbildung?",
              options: [
                "25 Prozent",
                "35 Prozent",
                "50 Prozent",
                "75 Prozent"
              ],
              correctAnswerIndex: 2,
              explanation: "Das betriebliche Abschlussprojekt ist das wichtigste Einzelelement der Prüfung und macht genau die Hälfte der Gesamtausbildungsnote (50%) aus."
            }
          }
        ]
      }
    ]
  },
  {
    id: "m32-internship-end",
    title: "32. Praktikum (Letzter Teil der Praxisphase)",
    description: "Abschluss realer Projekte, Erstellung der betrieblichen IHK-Dokumentation und Vorbereitung auf die mündliche Verteidigung.",
    icon: "Award",
    lessons: [
      {
        id: "internship-closing",
        title: "Systemübergabe & Projektdokumentation",
        description: "Übergabe und Abnahme des Systems, Einholen der Kundensignatur und Verfassen des IHK Reportings.",
        contentMarkdown: `### Projektabschluss & Abnahme im Ausbildungsbetrieb

Zum Ende deiner Praxisphase realisierst du dein Abschlussprojekt. Die Abwicklung folgt streng professionellen Abläufen.

#### Wichtige formelle Abschlussschritte:
- **Soll-Ist-Vergleich:** Abgleich aller realisierten Komponenten mit dem im Soll-Konzept vereinbarten Projektumfang.
- **Qualitätssicherung / Testing:** Funktionstests (z.B. Backup einspielen und Datenintegrität verifizieren).
- **Projektabnahme & Übergabe:** Formelle Übergabe des Systems an den Kunden oder internen Auftraggeber. Dokumentiert durch ein unterschriebenes **Übergabeprotokoll**.
- **Erstellung des IHK-Projektberichts:** Strukturierter Bericht über deine Projektabwicklung, welcher pünktlich hochgeladen werden muss.`,
        exercises: [
          {
            id: "m32-ex1",
            title: "Projektabnahme Nachweis",
            type: ExerciseType.MULTIPLE_CHOICE,
            xpReward: 15,
            multipleChoice: {
              question: "Welches Dokument belegt am Ende eines IHK-Projekts die erfolgreiche Übergabe des IT-Systems an den Kunden?",
              options: [
                "Eine formlose E-Mail des System-Administrators",
                "Das unterzeichnete Übergabe- und Abnahmeprotokoll",
                "Der Kassenbeleg des Hardware-Händlers",
                "Die erste Stromrechnung des Servers"
              ],
              correctAnswerIndex: 1,
              explanation: "Ein formelles Übergabeprotokoll mit den Unterschriften von Tester und Auftraggeber belegt die vertragsgemäße Bereitstellung und den Gefahrenübergang."
            }
          }
        ]
      }
    ]
  },
  {
    id: "m33-cloud-admin",
    title: "33. Cloud Administration",
    description: "Cloud-Modelle (SaaS, PaaS, IaaS), Public- vs. Private Cloud-Infrastrukturen und Administration mit OpenStack/AWS.",
    icon: "Zap",
    lessons: [
      {
        id: "cloud-models-admin",
        title: "Cloud Service-Modelle & Bereitstellungstypen",
        description: "Architekturunterscheidung zwischen Infrastructure, Platform und Software as a Service.",
        contentMarkdown: `### Cloud Architekturen für Modern System Engineers

Als Fachinformatiker administrierst du zunehmend hybride Landschaften, die das lokale Rechenzentrum (On-Premises) mit dynamischen Public-Cloud-Ressourcen verknüpfen.

---

### Tiefergehende technische Erklärungen

#### 1. Die drei Service-Modelle (IaaS, PaaS, SaaS)
Das Verständnis über die Trennung von Zuständigkeiten ist ein kritisches IHK-Thema (sogenanntes **Shared Responsibility Model**):
- **IaaS (Infrastructure as a Service):** Der Cloud-Provider liefert die reine, virtualisierte Basisinfrastruktur (reine Server-Rechenleistung, virtueller Storage, Firewalls, vRouters). Um die Installation des Betriebssystems, dessen Härtung, Backups, Updates und Anwendungssoftware bist allein **du** verantwortlich.
  - *Beispiele:* AWS EC2, Microsoft Azure VMs, Google Compute Engine.
- **PaaS (Platform as a Service):** Der Provider stellt das Betriebssystem und die Laufzeitumgebungen (z.B. Java, PHP, Python, Container-Orchestrierungen) bereit und managed diese. Du lädst lediglich deinen Programmcode hoch.
  - *Beispiele:* Heroku, Google App Engine, Azure App Services.
- **SaaS (Software as a Service):** Der Provider managed und pflegt den gesamten Software-Stack bis hin zur Anwendungsschicht. Du bedienst die fertige Anwendung rein über Browser oder APIs.
  - *Beispiele:* Microsoft 365, Google Workspace, Salesforce.

#### 2. Cloud-Bereitstellungstypen (Deployment Models)
- **Public Cloud:** Infrastruktur gehört dem Cloud-Provider und wird geteilt mit vielen Mandanten (Multi-Tenancy) über das öffentliche Internet bereitgestellt (z.B. AWS, Azure).
- **Private Cloud:** Infrastruktur wird exklusiv für ein einziges Unternehmen betrieben (höhere Compliance). Kann lokal On-Premises aufgebaut sein (z.B. mit **OpenStack**) oder extern gehostet werden.
- **Hybrid Cloud:** Die Kombination aus Public und Private Cloud. Sensible Personaldaten bleiben in der lokalen Private Cloud, während unkritische Berechnungen oder Webshops in die Public Cloud skaliert werden.
- **Multi-Cloud:** Nutzung von Diensten verschiedener Public-Cloud-Anbieter parallel, um Vendor Lock-In (Hersteller-Abhängigkeit) vorzubeugen.

#### 3. Kernkonzepte moderner Cloud-Systeme
- **Skalierbarkeit (Scalability):**
  - *Vertikal (Scale-up):* Ein System wird durch Zuweisen von mehr Ressourcen vergrößert (z.B. VM-Upgrade von 4 auf 16 Core-CPUs). Hat physikalische Limits.
  - *Horizontal (Scale-out):* Es werden zusätzliche, baugleiche VM-Instanzen hinzugebucht (z.B. ein zweiter Webserver hinter einem Load-Balancer). Nahezu unbegrenzt möglich.
- **Elastizität (Elasticity):** Automatische Skalierung (Auto-Scaling) basierend auf der aktuellen Systemauslastung (z.B. Hinzufügen einer VM, wenn CPU-Auslastung für >5 Minuten über 80% steigt).
- **Hochverfügbarkeit (High Availability - HA):** Verteilung von Systemkomponenten über mehrere isolierte Rechenzentren desselben Anbieters (sogenannte **Availability Zones - AZ**), um absolute Ausfallsicherheit zu gewährleisten.

---

### Best Practices aus der Praxis

1. **Shared Responsibility verstehen:** Vergebe nie root-Zugriffe auf Cloud-Konten. Erstelle feingranulare IAM-Benutzer (Identity & Access Management) mit MFA (Multi-Faktor-Authentifizierung) und weise Lese-/Schreibrechte streng nach dem Minimalprinzip (Least Privilege) zu.
2. **Kosten-Budgets setzen:** Nutze automatische Cost-Alarms. Da Abrechnungen nutzungsabhängig erfolgen (Pay-as-you-go), können unfertige Test-Instanzen oder Denial-of-Service-Angriffe unbemerkt existenzbedrohende Rechnungen verursachen.

---

### Häufige Fehlerquellen & IHK-Stolpersteine

- ⚠️ **Fehlende Verschlüsselung auf Object-Storages:** Offene Cloud-Daten-Eimer (wie AWS S3 Buckets) ohne aktivierte Standardverschlüsselung oder mit fehlerhaft für jeden Lesezugriff ("Public Read") konfigurierten Policies sind eines der häufigsten Einfallstore für verheerende Datenschutz-Vorfälle (DSGVO-Verstoß).
- ⚠️ **Vendor Lock-In unterschätzen:** Wenn hochspezialisierte proprietäre Cloud-Dienstleistungen (wie AWS DynamoDB) tief in eigene Systeme integriert werden, wird eine spätere Migration zu einem anderen Anbieter unbezahlbar und technisch hochkomplex. Setze bevorzugt auf containerisierte Workloads (z.B. Docker & Kubernetes), die plattformunabhängig lauffähig sind.`,
        exercises: [
          {
            id: "m33-ex1",
            title: "IaaS Modell einordnen",
            type: ExerciseType.MULTIPLE_CHOICE,
            xpReward: 15,
            multipleChoice: {
              question: "Welcher Cloud-Servicetyp stellt dem Kunden ausschließlich virtuelle Serverhardware, virtuellen Plattenplatz und Netzwerk-Konfigurationsbausteine zur Verfügung?",
              options: [
                "Software as a Service (SaaS)",
                "Infrastructure as a Service (IaaS)",
                "Platform as a Service (PaaS)",
                "Service im Rechenzentrum vor Ort (On-Premise)"
              ],
              correctAnswerIndex: 1,
              explanation: "Infrastructure as a Service (IaaS) liefert nur die basale IT-Infrastruktur wie VMs, Festplatten und Gateways. Um OS-Updates und Software kümmert sich allein der Admin."
            }
          }
        ]
      }
    ]
  }
];
