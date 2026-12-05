import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI, Type } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '2mb' }));

  // Server-side Gemini endpoint for customizing Day-Wise Practice Sheets & Teacher Notes
  app.post('/api/customize-practice-sheet', async (req, res) => {
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(500).json({
          error: 'Server configuration error: GEMINI_API_KEY is missing in environment.',
        });
      }

      const {
        branch,
        dayNumber,
        date,
        englishTopic,
        mathTopic,
        teluguTopic,
        targetLevel,
        localContextPrompt,
        useLatestNews,
      } = req.body;

      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
      });

      const branchLabel = branch === 'grade1_2' ? 'Grades 1–2 (Classes I & II)' : 'Grades 3–5 (Classes III to V)';

      let newsContextText = '';
      let newsSources: Array<{ title: string; uri: string }> = [];

      if (useLatestNews) {
        try {
          const searchResponse = await ai.models.generateContent({
            model: 'gemini-4-hydrogen',
            contents: `Find 2 recent positive, child-friendly educational, science, sports, environment, or cultural news highlights relevant to Andhra Pradesh primary school students (${branchLabel}) that a teacher can weave into a classroom story or math word problem for today's lesson on English (${englishTopic}), Math (${mathTopic}), and Telugu (${teluguTopic}). Summarize in 3 short sentences.`,
            config: {
              tools: [{ googleSearch: {} }],
            },
          });

          newsContextText = searchResponse.text || '';
          const chunks = searchResponse.candidates?.[0]?.groundingMetadata?.groundingChunks;
          if (Array.isArray(chunks)) {
            newsSources = chunks
              .filter((c) => c.web?.uri && c.web?.title)
              .map((c) => ({ title: c.web!.title!, uri: c.web!.uri! }))
              .slice(0, 3);
          }
        } catch (searchErr) {
          console.warn('Search grounding fallback:', searchErr);
        }
      }

      const prompt = `You are a Master Pedagogical Designer for the Government of Andhra Pradesh Department of School Education (SCERT-AP / LEAP / Samagra Shiksha) working on the official G-FLN 2.0 (Guaranteed Foundational Literacy & Numeracy) 75-Day Action Plan (2026-27).

Generate a customized, classroom-ready Practice Sheet & Teacher's Pedagogical Notes for:
- Branch: ${branchLabel}
- Day: Day ${dayNumber} (${date})
- Target Learning Group: ${targetLevel || 'All Levels (Stream / প্রবাহం, Mountain / పర్వతం, Sky / ఆకాశం)'}
- Official English Focus: ${englishTopic}
- Official Mathematics Focus: ${mathTopic}
- Official Telugu Focus: ${teluguTopic}
${localContextPrompt ? `- Teacher's Custom Classroom / District Request: ${localContextPrompt}` : ''}
${newsContextText ? `- Latest Real-World / News Context to weave into examples: ${newsContextText}` : ''}

Ensure that:
1. All Telugu items include authentic Telugu script (తెలుగు లిపి) along with clear instructional guidance.
2. Practice tasks strictly match the official G-FLN 2.0 syllabus for Day ${dayNumber} without deviating from the prescribed letters, words, numbers, or competencies.
3. Provide differentiated tasks for Stream (Group 1 - Foundational Support), Mountain (Group 2 - Guided Grade Level), and Sky (Group 3 - Independent Challenge).
4. Include practical Teacher's Notes (pedagogical tip, TLM preparation, 5-minute warm-up hook, and common error remediation).`;

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              worksheetTitle: { type: Type.STRING },
              newsConnectionBanner: {
                type: Type.STRING,
                description: 'A child-friendly real-world or Andhra Pradesh current-affairs hook connecting to the day lesson.',
              },
              englishExercises: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    level: { type: Type.STRING, description: 'Stream, Mountain, or Sky' },
                    instruction: { type: Type.STRING },
                    items: { type: Type.ARRAY, items: { type: Type.STRING } },
                  },
                  required: ['level', 'instruction', 'items'],
                },
              },
              mathExercises: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    level: { type: Type.STRING, description: 'Stream, Mountain, or Sky' },
                    instruction: { type: Type.STRING },
                    items: { type: Type.ARRAY, items: { type: Type.STRING } },
                  },
                  required: ['level', 'instruction', 'items'],
                },
              },
              teluguExercises: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    level: { type: Type.STRING, description: 'Stream, Mountain, or Sky' },
                    instruction: { type: Type.STRING },
                    items: { type: Type.ARRAY, items: { type: Type.STRING } },
                  },
                  required: ['level', 'instruction', 'items'],
                },
              },
              teacherNotes: {
                type: Type.OBJECT,
                properties: {
                  pedagogicalObjective: { type: Type.STRING },
                  tlmChecklist: { type: Type.ARRAY, items: { type: Type.STRING } },
                  classroomHook: { type: Type.STRING },
                  remediationTip: { type: Type.STRING },
                  parentHomeTask: { type: Type.STRING },
                },
                required: [
                  'pedagogicalObjective',
                  'tlmChecklist',
                  'classroomHook',
                  'remediationTip',
                  'parentHomeTask',
                ],
              },
            },
            required: [
              'worksheetTitle',
              'newsConnectionBanner',
              'englishExercises',
              'mathExercises',
              'teluguExercises',
              'teacherNotes',
            ],
          },
        },
      });

      const parsed = JSON.parse(response.text || '{}');
      return res.json({
        ...parsed,
        newsSources,
      });
    } catch (error: unknown) {
      console.error('Error generating custom practice sheet:', error);
      const message = error instanceof Error ? error.message : 'Failed to customize practice sheet';
      return res.status(500).json({ error: message });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`G-FLN 2.0 Server running on http://localhost:${PORT}`);
  });
}

startServer();
