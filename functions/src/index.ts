import { initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { onCall, onRequest, HttpsError } from 'firebase-functions/v2/https';
import { defineSecret } from 'firebase-functions/params';
import { setGlobalOptions } from 'firebase-functions/v2';
import { GoogleGenerativeAI } from '@google/generative-ai';

initializeApp();
setGlobalOptions({ region: 'asia-south1', maxInstances: 10, memory: '256MiB' });
const geminiApiKey = defineSecret('GEMINI_API_KEY');
const allowedOrigins = new Set(['https://akhilsgdrive-debug.github.io', 'http://localhost:5173']);
const windows = new Map<string, { count: number; reset: number }>();

function allowRequest(key: string, maximum = 12, windowMs = 60_000) {
  const now = Date.now(); const current = windows.get(key);
  if (!current || current.reset < now) { windows.set(key, { count: 1, reset: now + windowMs }); return true; }
  if (current.count >= maximum) return false; current.count += 1; return true;
}
function systemInstruction(language: 'te'|'en') {
  return `You are దైవనాదం ఆధ్యాత్మిక సహాయకుడు, an educational Hindu devotional guide. Reply in ${language === 'te' ? 'clear Telugu' : 'clear English'}. Be respectful and neutral. Distinguish traditional beliefs from historically verifiable claims. Never invent, reconstruct, or complete scripture quotations, verse numbers, temple timings, ticket prices, festival dates, or references. When exact wording or a source is uncertain, say you are uncertain and recommend checking a recognised edition or official temple source. Acknowledge that interpretations differ across traditions. Do not provide medical, legal, financial, or dangerous advice. Keep the reply under 450 words.`;
}

export const devotionalAssistant = onRequest({ secrets: [geminiApiKey], cors: false }, async (request, response) => {
  const origin = request.headers.origin || '';
  if (origin && !allowedOrigins.has(origin)) { response.status(403).json({ error: 'Origin not allowed.' }); return; }
  if (origin) { response.set('Access-Control-Allow-Origin', origin); response.set('Vary', 'Origin'); }
  response.set('Access-Control-Allow-Methods', 'POST, OPTIONS'); response.set('Access-Control-Allow-Headers', 'Content-Type');
  if (request.method === 'OPTIONS') { response.status(204).send(''); return; }
  if (request.method !== 'POST') { response.status(405).json({ error: 'POST required.' }); return; }
  const ip = request.ip || 'unknown'; if (!allowRequest(ip)) { response.status(429).json({ error: 'Too many requests. Try again shortly.' }); return; }
  const prompt = typeof request.body?.prompt === 'string' ? request.body.prompt.trim() : '';
  const language = request.body?.language === 'en' ? 'en' : 'te';
  if (!prompt || prompt.length > 800) { response.status(400).json({ error: 'Prompt must be between 1 and 800 characters.' }); return; }
  try {
    const client = new GoogleGenerativeAI(geminiApiKey.value());
    const model = client.getGenerativeModel({ model: 'gemini-1.5-flash', systemInstruction: systemInstruction(language) });
    const result = await model.generateContent(prompt);
    const reply = result.response.text().trim();
    response.set('Cache-Control', 'no-store').status(200).json({ reply });
  } catch (error) { console.error('Assistant request failed', error); response.status(503).json({ error: language === 'te' ? 'సహాయకుడు ప్రస్తుతం అందుబాటులో లేరు.' : 'The assistant is temporarily unavailable.' }); }
});

export const provisionAdmin = onCall(async request => {
  if (!request.auth?.token.admin) throw new HttpsError('permission-denied', 'An existing administrator must provision another administrator.');
  const email = typeof request.data?.email === 'string' ? request.data.email.trim().toLowerCase() : '';
  if (!email) throw new HttpsError('invalid-argument', 'Email is required.');
  const user = await getAuth().getUserByEmail(email);
  await getAuth().setCustomUserClaims(user.uid, { ...user.customClaims, admin: true });
  return { uid: user.uid, email: user.email, admin: true };
});
