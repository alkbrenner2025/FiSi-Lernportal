# 🎓 FiSi-Lernportal – IHK-Prüfungsvorbereitung für Fachinformatiker Systemintegration

Das **FiSi-Lernportal** ist eine moderne, interaktive Webanwendung, die speziell für angehende Fachinformatiker und Fachinformatikerinnen für Systemintegration (FISI) zur Vorbereitung auf die IHK-Abschlussprüfung entwickelt wurde. Es kombiniert strukturierte Lerninhalte mit praxisnahen Simulationen und modernster künstlicher Intelligenz (lokal via Ollama oder über die Google Gemini API).

---

## 🚀 Kernfunktionen

### 1. 🤖 KI-Lehrcoach "Herr Wagner"
*   **Interaktive Hilfe:** Ein virtueller IHK-Prüfer und Fachdozent steht den Nutzern jederzeit für fachliche Fragen zur Seite.
*   **Gemini & Ollama Support:** Unterstützt sowohl die cloudbasierte Google Gemini API (`gemini-3.5-flash`) als auch **lokale LLMs** über einen installierten Ollama-Server (z. B. `llama3` oder `phi3`).
*   **Kontextsensitiv:** Der Chatbot kann sich direkt auf das aktuell geöffnete Lernmodul oder eine bestimmte Übungsaufgabe beziehen.

### 2. 🐧 Linux-Terminal-Simulation
*   **Praxisnahe CLI-Übungen:** Ein simuliertes Linux-Terminal ermöglicht das Ausführen gängiger Shell-Befehle (`ls`, `cd`, `mkdir`, `rm`, `cat`, `chmod`, `chown`, `ip`, `ping` etc.).
*   **Automatisierte Validierung:** Übungsaufgaben überprüfen im Hintergrund das Dateisystem und die ausgeführten Befehle, um dem Schüler direktes Feedback zu geben.

### 3. 🕸️ IP-Subnetz-Trainer
*   **Subnetting verstehen:** Interaktive Berechnungen für Netz- und Broadcast-Adressen, nutzbare Host-Bereiche sowie Host-Anzahlen basierend auf CIDR-Suffixen.
*   **Direkte Auswertung:** Sofortiges Feedback und detaillierte mathematische Erklärungen für jede Aufgabe.

### 4. 📝 IHK-Projektantrags-Prüfer
*   **Entwurf-Editor:** Strukturierter Editor zur Erstellung des IHK-Projektantrags (Ist-Zustand, Soll-Konzept, Zeitplanung, Phasen, etc.).
*   **KI-Prüfer-Feedback:** Bewertet den Entwurf automatisch nach IHK-Richtlinien:
    *   Prüfung der Stundenverteilung (muss exakt **40 Stunden** betragen).
    *   Analyse der fachlichen Tiefe für den Systemintegration-Schwerpunkt.
    *   Bewertung der Wirtschaftlichkeit (z. B. Nutzwertanalyse).
    *   Konkrete Verbesserungsvorschläge und ein Alternativvorschlag für die Zeitplanung.

### 5. 🧠 Dynamisches Empfehlungs- & Lernfeldsystem
*   **KI-Lernfeld-Generator:** Nutzer können eigene, spezifische IHK-Themen eingeben, woraufhin die KI ein maßgeschneidertes Lernmodul inklusive Lektionstext, Quizfragen und spezialisiertem Tutor-Prompt generiert.
*   **Progress-basierte Empfehlungen:** Analysiert XP, Level und Fortschritt, um personalisierte Wiederholungen oder neue Lernpfade vorzuschlagen.

---

## 🛠️ Systemarchitektur & Technologien

```mermaid
graph TD
    A[React Frontend] -->|API Requests| B[Express Backend]
    B -->|Proxy| C[Google Gemini API]
    B -->|Proxy| D[Lokaler Ollama Server]
    A -->|State Management| E[LocalStorage Progress & Settings]
```

*   **Frontend:** React 19, TypeScript, Vite, Tailwind CSS v4 (für das Styling), Lucide React (Icons), Motion/React (Animationen).
*   **Backend:** Node.js, Express, TSX (zur direkten Ausführung von TypeScript).
*   **KI-Integration:**
    *   `@google/genai` SDK für die Gemini-3.5 Integration.
    *   Eigene Proxy-Schnittstellen für die lokale Ollama-Chat-API (`/api/chat`).

---

## ⚙️ Installation & Setup

### Voraussetzungen
*   **Node.js** (v18+)
*   *Optional:* Ein lokal installierter und laufender **Ollama**-Server für Offline-Modus.

### 1. Repository klonen & Abhängigkeiten installieren
```bash
git clone https://github.com/alkbrenner2025/FiSi-Lernportal.git
cd FiSi-Lernportal
npm install
```

### 2. Umgebungsvariablen konfigurieren
Erstelle eine Datei namens `.env` im Hauptverzeichnis (oder passe die `.env.local` an):
```env
GEMINI_API_KEY=dein_gemini_api_key_hier
```

### 3. Server lokal starten (Entwicklungsmodus)
```bash
npm run dev
```
Die Anwendung ist nun unter [http://localhost:3000](http://localhost:3000) erreichbar.

---

## 💡 Nutzung lokaler Sprachmodelle (Ollama)

Um die Anwendung vollständig offline oder ohne Gemini API-Key zu nutzen:

1.  **Ollama installieren** (von [ollama.com](https://ollama.com)).
2.  Ein gewünschtes Modell herunterladen (z. B. `llama3`):
    ```bash
    ollama pull llama3
    ```
3.  **WICHTIG:** Starte Ollama mit aktivierten CORS-Berechtigungen, damit der Express-Server Anfragen weiterleiten kann:
    *   **macOS / Linux:**
        ```bash
        OLLAMA_ORIGINS="*" ollama serve
        ```
    *   **Windows (PowerShell):**
        ```powershell
        $env:OLLAMA_ORIGINS="*"
        ollama serve
        ```
4.  Öffne im Lernportal das Menü **Settings** (System-Optionen) und aktiviere **"Nutze lokales Ollama"**. Die verfügbaren Modelle werden automatisch vom Server geladen.

---

## 📝 Details zur aktuellen Version (Lokale Ollama-Historie)

In der neuesten Version wurden folgende Updates implementiert:
*   **Historien-Support für Ollama:** Die Server-Proxy-Route `/api/ollama/chat` in `server.ts` wurde erweitert, sodass sie nun die gesamte Chat-Historie entgegennimmt und in das von Ollama erwartete Message-Format (`{ role: 'user' | 'assistant', content: ... }`) konvertiert. Dadurch behält "Herr Wagner" auch im Ollama-Modus den Gesprächskontext.
*   **Robuste Fehlerbehandlung:** Die Benutzeroberfläche in `AssistantChat.tsx` zeigt nun dedizierte Fehlermeldungen, wenn der lokale Ollama-Server nicht erreichbar ist (z. B. fehlendes Starten mit CORS oder falscher Port).
*   **Modellanzeige im Chat-Header:** Im Chat wird stets signalisiert, welches Modell aktuell aktiv ist (z. B. *Ollama (llama3)* oder *Gemini 3.5*).
