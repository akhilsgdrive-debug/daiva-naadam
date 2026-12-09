import { onRequest } from 'firebase-functions/v2/https';
import { defineSecret } from 'firebase-functions/params';
import { initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore, FieldValue } from 'firebase-admin/firestore';
import { GoogleGenerativeAI } from '@google/generative-ai';
import crypto from 'node:crypto';

initializeApp();
const geminiKey = defineSecret('GEMINI_API_KEY');
const db = getFirestore();
const allowedOrigins = new Set(['https://akhilsgdrive-debug.github.io','http://localhost:5173']);

function cors(req:any,res:any){const origin=String(req.headers.origin||'');if(allowedOrigins.has(origin))res.set('Access-Control-Allow-Origin',origin);res.set('Vary','Origin');res.set('Access-Control-Allow-Methods','POST, OPTIONS');res.set('Access-Control-Allow-Headers','Content-Type, Authorization');}
function ipHash(req:any){return crypto.createHash('sha256').update(String(req.ip||req.headers['x-forwarded-for']||'unknown')).digest('hex').slice(0,24)}
async function rateLimit(req:any,limit=12){const key=`${ipHash(req)}_${new Date().toISOString().slice(0,13)}`;const ref=db.collection('rateLimits').doc(key);return db.runTransaction(async tx=>{const snap=await tx.get(ref);const count=snap.exists?Number(snap.data()?.count||0):0;if(count>=limit)return false;tx.set(ref,{count:count+1,updatedAt:FieldValue.serverTimestamp()},{merge:true});return true;});}

export const devotionalAssistant = onRequest({region:'asia-south1',secrets:[geminiKey],timeoutSeconds:30,memory:'256MiB'},async(req,res)=>{cors(req,res);if(req.method==='OPTIONS'){res.status(204).send('');return;}if(req.method!=='POST'){res.status(405).json({error:'Method not allowed'});return;}if(!allowedOrigins.has(String(req.headers.origin||''))){res.status(403).json({error:'Origin not allowed'});return;}const message=typeof req.body?.message==='string'?req.body.message.trim():'';const language=req.body?.language==='en'?'English':'Telugu';if(!message||message.length>800){res.status(400).json({error:'Message must be between 1 and 800 characters'});return;}if(!(await rateLimit(req))){res.status(429).json({error:'Request limit reached. Try again later.'});return;}try{const model=new GoogleGenerativeAI(geminiKey.value()).getGenerativeModel({model:'gemini-1.5-flash',systemInstruction:`You are the DAIVA NAADAM spiritual education assistant. Reply in ${language}. Be respectful and concise. Distinguish traditional belief from historically verified fact. Never fabricate scripture quotations, verse numbers, sources, temple timings, prices or official claims. State uncertainty clearly. Do not claim one interpretation is universally accepted. Encourage checking a reliable edition or official temple site where appropriate. Do not give medical, legal or financial advice.`});const result=await model.generateContent(message);res.json({reply:result.response.text()});}catch(error){console.error('assistant error',error);res.status(503).json({error:'Assistant unavailable'});}});

export const provisionAdmin = onRequest({region:'asia-south1'},async(req,res)=>{cors(req,res);if(req.method==='OPTIONS'){res.status(204).send('');return;}if(req.method!=='POST'){res.status(405).json({error:'Method not allowed'});return;}const bearer=String(req.headers.authorization||'');if(!bearer.startsWith('Bearer ')){res.status(401).json({error:'Authentication required'});return;}try{const caller=await getAuth().verifyIdToken(bearer.slice(7));if(caller.admin!==true){res.status(403).json({error:'An existing administrator must provision another administrator'});return;}const uid=String(req.body?.uid||'');if(!uid){res.status(400).json({error:'uid required'});return;}await getAuth().setCustomUserClaims(uid,{admin:true});await db.collection('adminAudit').add({action:'grant_admin',targetUid:uid,actorUid:caller.uid,createdAt:FieldValue.serverTimestamp()});res.json({ok:true});}catch{res.status(401).json({error:'Invalid authentication'});}});
