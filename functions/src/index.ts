import { initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { FieldValue, getFirestore } from 'firebase-admin/firestore';
import { setGlobalOptions } from 'firebase-functions/v2';
import { HttpsError, onCall } from 'firebase-functions/v2/https';
import { defineSecret } from 'firebase-functions/params';
import { GoogleGenerativeAI } from '@google/generative-ai';

initializeApp();
setGlobalOptions({ region: 'asia-south1', maxInstances: 10 });
const geminiKey = defineSecret('GEMINI_API_KEY');

const assistantSystem = `You are దైవనాదం ఆధ్యాత్మిక సహాయకుడు, a respectful Telugu and English devotional assistant.
Reply in the user's requested language. Distinguish traditional belief from historically verified fact.
Never invent scripture quotations, verse numbers, temple timings, prices, or references. If uncertain, say so.
Do not claim one religious interpretation is universally accepted. Keep responses concise and respectful.`;

export const devotionalAssistant = onCall(
  { secrets: [geminiKey], enforceAppCheck: true, cors: true },
  async request => {
    if (!request.auth) throw new HttpsError('unauthenticated', 'Please sign in to use the assistant.');
    const message = String(request.data?.message || '').trim();
    const language = request.data?.language === 'en' ? 'English' : 'Telugu';
    if (message.length < 2 || message.length > 1000) throw new HttpsError('invalid-argument', 'Message must be 2-1000 characters.');

    const db = getFirestore();
    const rateRef = db.doc(`aiRateLimits/${request.auth.uid}`);
    const now = Date.now();
    await db.runTransaction(async transaction => {
      const snap = await transaction.get(rateRef);
      const data = snap.data();
      const windowStart = data?.windowStart?.toMillis?.() || 0;
      const count = now - windowStart < 60_000 ? (data?.count || 0) : 0;
      if (count >= 10) throw new HttpsError('resource-exhausted', 'Please wait before asking another question.');
      transaction.set(rateRef, { count: count + 1, windowStart: count === 0 ? FieldValue.serverTimestamp() : data?.windowStart }, { merge: true });
    });

    try {
      const genAI = new GoogleGenerativeAI(geminiKey.value());
      const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash', systemInstruction: assistantSystem });
      const result = await model.generateContent(`Reply in ${language}. User: ${message}`);
      return { answer: result.response.text() };
    } catch {
      throw new HttpsError('internal', 'The assistant is temporarily unavailable.');
    }
  },
);

export const subscribeNewsletter = onCall({ enforceAppCheck: true, cors: true }, async request => {
  const email = String(request.data?.email || '').trim().toLowerCase();
  const consent = request.data?.consent === true;
  if (!/^\S+@\S+\.\S+$/.test(email) || !consent) throw new HttpsError('invalid-argument', 'Valid email and consent are required.');
  const id = Buffer.from(email).toString('base64url');
  await getFirestore().doc(`newsletterSubscribers/${id}`).set({ email, consent, active: true, createdAt: FieldValue.serverTimestamp() }, { merge: true });
  return { ok: true };
});

export const provisionAdmin = onCall(async request => {
  // Only an EXISTING administrator may provision another administrator.
  // Bootstrap the first admin via the one-time Admin SDK script in docs/ADMIN_SETUP.md.
  if (request.auth?.token.admin !== true) throw new HttpsError('permission-denied', 'Administrator access required.');
  const uid = String(request.data?.uid || '');
  if (!uid) throw new HttpsError('invalid-argument', 'User UID is required.');
  await getAuth().setCustomUserClaims(uid, { admin: true });
  return { ok: true };
});
