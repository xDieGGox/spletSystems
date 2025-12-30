// src/pages/api/contact.ts
import type { APIRoute } from 'astro';
import { getFirestore } from '../../server/firebaseAdmin';
import { Timestamp } from 'firebase-admin/firestore';

export const prerender = false; // este endpoint corre en runtime (SSR)

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const POST: APIRoute = async ({ request }) => {
  try {
    const fd = await request.formData();

    const name = String(fd.get('name') || '').trim();
    const email = String(fd.get('email') || '').trim().toLowerCase();
    const message = String(fd.get('message') || '').trim();
    const hp = String(fd.get('_hp') || ''); // honeypot antispam

    if (hp) return new Response(JSON.stringify({ ok: true }), { status: 200 });
    if (!name || !email || !message || !emailRegex.test(email)) {
      return new Response(JSON.stringify({ error: 'Datos inválidos' }), { status: 400 });
    }

    const db = getFirestore();
    await db.collection('contacts').add({
      name,
      email,
      message,
      createdAt: Timestamp.now(),
      ua: request.headers.get('user-agent') || '',
      ref: request.headers.get('referer') || '',
    });

    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ error: 'Server error' }), { status: 500 });
  }
};
