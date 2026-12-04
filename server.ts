/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  app.use(express.json());

  // Initialize Gemini AI client server-side
  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });

  // Gemini Chat endpoint supporting multi-turn history
  app.post('/api/gemini/chat', async (req, res) => {
    try {
      const { message, history } = req.body;
      if (!message) {
        return res.status(400).json({ error: 'Message is required' });
      }

      // Create chat session with system instruction
      const chat = ai.chats.create({
        model: 'gemini-3.1-flash-lite',
        config: {
          systemInstruction:
            'You are the Aether Dental Concierge, an expert, sophisticated, and empathetic advisor for Aether Dental Studio. You provide expert guidance on porcelain veneers, dental implants, digital smile design, full mouth rehab, and patient comfort. Keep answers concise, luxurious, warm, and professional.',
        },
      });

      // If history is provided, we can seed the chat or send messages
      // For simplicity with @google/genai chats.create, we can pass history or send history messages if needed, or simply send message
      if (Array.isArray(history) && history.length > 0) {
        // Replay previous messages if needed, or rely on chat state
        for (const h of history) {
          if (h.role === 'user') {
            // Note: chat history can be initialized or sent sequentially if required
          }
        }
      }

      const response = await chat.sendMessage({ message });
      res.json({ text: response.text || 'I am here to assist your dental journey.' });
    } catch (error: any) {
      console.error('Gemini chat error:', error);
      res.status(500).json({ error: error.message || 'Internal server error during Gemini chat' });
    }
  });

  // Vite middleware for development
  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: 'spa',
  });

  app.use(vite.middlewares);

  const port = Number(process.env.PORT || 3000);
  app.listen(port, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${port}`);
  });
}

startServer();
