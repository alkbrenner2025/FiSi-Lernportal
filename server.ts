/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

// Lazy-loaded Gemini AI client to avoid crashes if API key is not present initially
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY is missing. Please set it under Settings -> Secrets.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  // JSON and URL-encoded body parsers
  app.use(express.json({ limit: "10mb" }));
  app.use(express.urlencoded({ extended: true, limit: "10mb" }));

  // API router / routes FIRST
  app.post("/api/gemini/evaluate-proposal", async (req, res) => {
    try {
      const { proposal } = req.body;
      if (!proposal) {
        return res.status(400).json({ error: "No proposal data provided." });
      }

      const client = getGeminiClient();
      const prompt = `Du bist ein erfahrener Prüfer der Industrie- und Handelskammer (IHK) für den Ausbildungsberuf "Fachinformatiker für Systemintegration".
Bewerte den folgenden IHK-Projektantrag gründlich nach formellen Kriterien, fachlicher Tiefe (FISI-Spezifisch), Wirtschaftlichkeit und der Sinnhaftigkeit der Stundenaufteilung (muss exakt 40 Stunden betragen!).

Antragsdaten:
- Projekttitel: ${proposal.title || "Nicht definiert"}
- Einsatzgebiet/Abteilung: ${proposal.department || "Nicht definiert"}
- Zielgruppe: ${proposal.targetGroup || "Nicht definiert"}
- Problembeschreibung (Ist-Zustand): ${proposal.problemDescription || "Nicht definiert"}
- Projektziele (Soll-Konzept): ${proposal.projectObjectives || "Nicht definiert"}
- Hardware/Softwareanforderungen: ${proposal.hardwareRequirements || "Nicht definiert"}
- Dokumentationsentwurf: ${proposal.documentationOutline || "Nicht definiert"}

Phasen- und Zeitplanung:
${JSON.stringify(proposal.projectPhasen || [], null, 2)}

Führe eine strukturierte Bewertung durch und antworte im JSON-Format gemäß folgendem Schema:
- approved: boolean (Wäre der Antrag so bereit zur Freigabe oder würde er zur Überarbeitung zurückgewiesen?)
- formelCheck: string (z.B. "In Ordnung" oder "Stundenaufteilung fehlerhaft")
- totalHours: number (Summierte Gesamtstunden aus der Tabelle. Muss exakt 40 sein!)
- techFeasibility: string (Stärke der Systemintegration, Komplexität, eigene Entscheidungen wie z.B. Nutzwertanalyse)
- commercialAspect: string (Wirtschaftlichkeitsanalyse vorhanden/ausreichend?)
- coreStrengths: string (Was ist an dem Antrag bereits gut gelöst?)
- improvements: string[] (Eine präzise Liste an konkreten Verbesserungen für den Prüfling)
- suggestedPhases: string (Ein Vorschlag für eine IHK-konforme Zeitplanung)`;

      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              approved: { type: Type.BOOLEAN },
              formelCheck: { type: Type.STRING },
              totalHours: { type: Type.INTEGER },
              techFeasibility: { type: Type.STRING },
              commercialAspect: { type: Type.STRING },
              coreStrengths: { type: Type.STRING },
              improvements: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              suggestedPhases: { type: Type.STRING }
            },
            required: [
              "approved",
              "formelCheck",
              "totalHours",
              "techFeasibility",
              "commercialAspect",
              "coreStrengths",
              "improvements",
              "suggestedPhases"
            ]
          }
        }
      });

      const responseText = response.text || "{}";
      const evaluationResult = JSON.parse(responseText.trim());
      res.json(evaluationResult);

    } catch (error: any) {
      console.error("Gemini Project Proposal evaluation failed:", error);
      res.status(500).json({
        error: error.message || "Fehler bei der IHK-Antragsprüfung",
        details: "Bitte stellen Sie sicher, dass Ihr GEMINI_API_KEY gültig ist."
      });
    }
  });

  // Automatically generate custom learning modules with lessons, quiz, and tutor suggestions
  app.post("/api/gemini/generate-module", async (req, res) => {
    try {
      const { topic, description } = req.body;
      if (!topic) {
        return res.status(400).json({ error: "No topic provided." });
      }

      const client = getGeminiClient();
      const prompt = `Du bist ein hochqualifizierter Prüfer der IHK und Fachtrainer für die Ausbildung zum Fachinformatiker für Systemintegration (FISI).
Generiere ein vollständiges Lernmodul zum Thema: "${topic}".
Beschreibung/Kontext: ${description || "Allgemeines FISI Thema."}

Das Modul muss folgendes enthalten:
1. Einen ansprechenden, kurzen Gesamttitel für das Thema.
2. Eine präzise Beschreibung (max. 100 Zeichen).
3. Eine fundierte, tiefe Lektion (auf Deutsch) im Markdown-Format (mindestens 200 Wörter) mit detaillierten Abschnitten wie Definition, Praxisbeispielen, technischen Erklärungen und "Häufige Fehlerquellen".
4. Eine themenbezogene Multiple-Choice-Testfrage zur Wissensüberprüfung mit genau 4 Optionen, dem korrekten Option-Index (0-basiert) und einer ausführlichen Antwort-Erklärung.
5. Einen angepassten System-Prompt für den Chat-Tutor, der genau auf dieses Thema ("${topic}") spezialisiert ist. Und nenne dich Herr Wagner, der IHK-Prüfer.
6. Drei kurze, passende Beispiel-Frageprompts für den Schüler, um das Thema im Chat zu vertiefen.

Antworte im JSON-Format gemäß folgendem Schema.`;

      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              lessonTitle: { type: Type.STRING },
              lessonContentMarkdown: { type: Type.STRING },
              exerciseTitle: { type: Type.STRING },
              quizQuestion: { type: Type.STRING },
              quizOptions: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              quizCorrectIndex: { type: Type.INTEGER },
              quizExplanation: { type: Type.STRING },
              tutorSystemPrompt: { type: Type.STRING },
              tutorSuggestedPrompts: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              }
            },
            required: [
              "title",
              "description",
              "lessonTitle",
              "lessonContentMarkdown",
              "exerciseTitle",
              "quizQuestion",
              "quizOptions",
              "quizCorrectIndex",
              "quizExplanation",
              "tutorSystemPrompt",
              "tutorSuggestedPrompts"
            ]
          }
        }
      });

      const responseText = response.text || "{}";
      const moduleResult = JSON.parse(responseText.trim());
      res.json(moduleResult);

    } catch (error: any) {
      console.error("Gemini Module generation failed:", error);
      res.status(500).json({
        error: error.message || "Fehler bei der automatischen Generierung des Lernmoduls.",
        details: "Stellen Sie sicher, dass Ihr GEMINI_API_KEY aktiv ist."
      });
    }
  });

  // Automatically generate custom learning recommendations based on the user's progress
  app.post("/api/gemini/recommendations", async (req, res) => {
    try {
      const { progress, defaultModules, customModules } = req.body;
      if (!progress) {
        return res.status(400).json({ error: "No progress data provided." });
      }

      const client = getGeminiClient();
      const prompt = `Du bist Herr Wagner, ein hochqualifizierter IHK-Prüfer und erfahrener Fachtrainer für die Ausbildung zum Fachinformatiker für Systemintegration (FISI).
Analysiere die folgenden Leistungen des Nutzers im Lernportal und erstelle:
1. Eine persönliche Coaching-Nachricht auf Deutsch (ca. 100-150 Wörter), motivierend, professionell, mit konkreten Tipps (Du-Form). Gehe auf das aktuelle Level (${progress.level || 1}), die gesammelten XP (${progress.xp || 0}) und die bereits bearbeiteten Lektionen/Übungen ein. Beziehe dich wertschätzend auf die geleistete Arbeit.
2. Empfohlene Themenwiederholungen (individuelle Themenwiederholungen) aus den vorhandenen Modulen. Nenne 1 bis 3 konkrete Lektionen, die der Nutzer entweder schon abgeschlossen hat (zur Wiederholung) oder die als nächstes anstehen (basierend darauf, ob sie abgeschlossen wurden oder nicht). Ordne sie genau den existierenden Modulen zu (mit moduleId und lessonId).
3. Empfohlene neue Lernpfade ("neue Lernpfade"). Das sind Themen, die in den Standardmodulen noch NICHT vorkommen, aber extrem wichtig & hochspezifisch für IHK-Abschlussprüfungen sind (z. B. "Kubernetes Pod-Netzwerke", "Ansible Automatisierung", "IPv6 Subnetting & Dual Stack", "OPNsense Firewall & Multi-WAN", "Zentrales Logging mit ELK-Stack"). Schlage 2 bis 3 innovative, spezialisierte Themen vor, die der Nutzer direkt per Klick im KI-Lernfeld-Generator erstellen könnte.

Leistungsdaten des Nutzers:
- Level: ${progress.level || 1}
- XP: ${progress.xp || 0}
- Bearbeitete Lektionen (IDs): ${JSON.stringify(progress.completedLessons || [])}
- Bearbeitete Übungen (IDs): ${JSON.stringify(progress.completedExercises || [])}

Verfügbare Standardmodule im Portal:
${JSON.stringify((defaultModules || []).map((m: any) => ({ id: m.id, title: m.title, lessons: (m.lessons || []).map((l: any) => ({ id: l.id, title: l.title })) })))}

Bisherige erstellte eigene Lernfelder:
${JSON.stringify((customModules || []).map((m: any) => ({ id: m.id, title: m.title })))}

Gib die Antwort exakt im geforderten JSON-Schema zurück.`;

      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              coachingMessage: { type: Type.STRING },
              recommendedReviews: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    topicName: { type: Type.STRING },
                    moduleId: { type: Type.STRING },
                    lessonId: { type: Type.STRING },
                    reason: { type: Type.STRING }
                  },
                  required: ["topicName", "moduleId", "lessonId", "reason"]
                }
              },
              recommendedNewPaths: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    title: { type: Type.STRING },
                    description: { type: Type.STRING },
                    buttonLabel: { type: Type.STRING }
                  },
                  required: ["title", "description", "buttonLabel"]
                }
              }
            },
            required: ["coachingMessage", "recommendedReviews", "recommendedNewPaths"]
          }
        }
      });

      const responseText = response.text || "{}";
      const resultObj = JSON.parse(responseText.trim());
      res.json(resultObj);

    } catch (error: any) {
      console.error("Gemini Recommendations generation failed:", error);
      res.status(500).json({
        error: error.message || "Fehler bei der Generierung der Empfehlungen.",
        details: "Stellen Sie sicher, dass Ihr GEMINI_API_KEY aktiv ist."
      });
    }
  });

  // AI chat / text response evaluator proxy
  app.post("/api/gemini/chat", async (req, res) => {
    try {
      const { prompt, history, systemInstruction } = req.body;
      
      let contentsInput: any;
      if (history && Array.isArray(history) && history.length > 0) {
        contentsInput = history
          .filter((msg: any) => msg && typeof msg.text === "string" && msg.text.trim().length > 0)
          .map((msg: any) => ({
            role: msg.sender === "user" ? "user" : "model",
            parts: [{ text: msg.text }]
          }));
      } else {
        if (!prompt) {
          return res.status(400).json({ error: "Prompt or history is required." });
        }
        contentsInput = prompt;
      }

      const client = getGeminiClient();
      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: contentsInput,
        config: {
          systemInstruction: systemInstruction || "Du bist ein hilfreicher Dozent für Fachinformatiker Ausbildung."
        }
      });

      res.json({ text: response.text });
    } catch (error: any) {
      console.error("Gemini Chat failed:", error);
      res.status(500).json({
        error: error.message || "Fehler beim Aufruf der Gemini API",
        details: "Nutzen Sie alternativ die lokalen Ollama Einstellungen."
      });
    }
  });

  // Ollama Dynamic Models list endpoint (Proxies to the user's custom running Ollama instance)
  app.post("/api/ollama/models", async (req, res) => {
    try {
      const { ollamaUrl } = req.body;
      if (!ollamaUrl) {
        return res.status(400).json({ error: "Ollama URL is required." });
      }

      // Safe clean up URL
      const cleanUrl = ollamaUrl.endsWith("/") ? ollamaUrl.slice(0, -1) : ollamaUrl;
      const targetUrl = `${cleanUrl}/api/tags`;

      const response = await fetch(targetUrl, {
        method: "GET",
        headers: { "Accept": "application/json" }
      });

      if (!response.ok) {
        throw new Error(`Ollama responded with status: ${response.status}`);
      }

      const data: any = await response.json();
      const modelNames = (data.models || []).map((m: any) => m.name || m.model);
      res.json({ models: modelNames });

    } catch (error: any) {
      console.warn("Ollama model query failed on server side:", error.message);
      res.status(500).json({
        error: `Konnte Ollama unter der Adresse nicht erreichen (${error.message}).`,
        help: "Stellen Sie sicher, dass Ollama lokal läuft und CORS aktiviert ist (OLLAMA_ORIGINS='*' ollama serve)."
      });
    }
  });

  // Proxy to Ollama Generation API
  app.post("/api/ollama/chat", async (req, res) => {
    try {
      const { ollamaUrl, model, prompt, systemPrompt, history } = req.body;
      if (!ollamaUrl || !model) {
        return res.status(400).json({ error: "Missing configuration fields for Ollama chat." });
      }
      if (!prompt && (!history || history.length === 0)) {
        return res.status(400).json({ error: "Prompt or history is required." });
      }

      const cleanUrl = ollamaUrl.endsWith("/") ? ollamaUrl.slice(0, -1) : ollamaUrl;
      const targetUrl = `${cleanUrl}/api/chat`;

      const messages: any[] = [];
      if (systemPrompt) {
        messages.push({ role: "system", content: systemPrompt });
      }

      if (history && Array.isArray(history) && history.length > 0) {
        messages.push(
          ...history
            .filter((msg: any) => msg && typeof msg.text === "string" && msg.text.trim().length > 0)
            .map((msg: any) => ({
              role: msg.sender === "user" ? "user" : "assistant",
              content: msg.text
            }))
        );
      } else if (prompt) {
        messages.push({ role: "user", content: prompt });
      }

      const payload = {
        model: model,
        messages,
        stream: false
      };

      const response = await fetch(targetUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error(`Ollama responded with status: ${response.status}`);
      }

      const data: any = await response.json();
      const textResponse = data.message?.content || data.response || "No output";
      res.json({ text: textResponse });

    } catch (error: any) {
      console.warn("Ollama chat failed on server-side:", error.message);
      res.status(500).json({
        error: `Konnte mit Ollama nicht chatten: ${error.message}`,
        details: "Bitte prüfen Sie Ihre Serveradresse oder nutzen Sie den Gemini API Modus."
      });
    }
  });

  // Vite or fallback static asset router
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
