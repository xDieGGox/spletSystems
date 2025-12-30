// src/server/firebaseAdmin.ts
import 'dotenv/config';
import { initializeApp, applicationDefault, cert, getApps } from 'firebase-admin/app';
import { getFirestore as _getFirestore } from 'firebase-admin/firestore';

function loadCreds() {
  const projectId = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const privateKey = (process.env.FIREBASE_PRIVATE_KEY || '').replace(/\\n/g, '\n');
  if (projectId && clientEmail && privateKey) {
    return { projectId, clientEmail, privateKey };
  }
  return null; // usaremos applicationDefault() si no hay envs
}

function ensureApp() {
  if (!getApps().length) {
    const creds = loadCreds();
    if (creds) {
      initializeApp({ credential: cert(creds) });
    } else {
      initializeApp({ credential: applicationDefault() });
    }
  }
}

export function getFirestore() {
  ensureApp();
  return _getFirestore();
}
