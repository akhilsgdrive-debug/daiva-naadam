#!/usr/bin/env node
import { applicationDefault, cert, initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { readFile } from 'node:fs/promises';

const email = process.argv[2]?.trim().toLowerCase();
if (!email) { console.error('Usage: node scripts/provision-admin.mjs admin@example.com [path/to/service-account.json]'); process.exit(1); }
const serviceAccountPath = process.argv[3];
const credential = serviceAccountPath ? cert(JSON.parse(await readFile(serviceAccountPath, 'utf8'))) : applicationDefault();
initializeApp({ credential });
const user = await getAuth().getUserByEmail(email);
await getAuth().setCustomUserClaims(user.uid, { ...user.customClaims, admin: true });
console.log(`Admin claim granted to ${user.email} (${user.uid}). The user must sign out and back in.`);
