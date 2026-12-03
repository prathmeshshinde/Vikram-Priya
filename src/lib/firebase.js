// Firebase web config for the shared blessings wall. The project identifiers below are public by
// design. The API key and app ID are read from .env.local (see README) so they stay out of the repo.
// This file must not import the Firebase SDK: it's checked on page load, and the SDK itself is only
// loaded on demand by ./blessings.js.
const env = (v) => (typeof v === 'string' && v.trim() && !v.startsWith('YOUR_') ? v.trim() : '')

export const firebaseConfig = {
  apiKey: env(import.meta.env.VITE_FIREBASE_API_KEY),
  authDomain: 'vikram-priyanka-wedding.firebaseapp.com',
  projectId: 'vikram-priyanka-wedding',
  storageBucket: 'vikram-priyanka-wedding.firebasestorage.app',
  messagingSenderId: '582463405312',
  appId: env(import.meta.env.VITE_FIREBASE_APP_ID),
}

/** False until both keys are filled in; the blessings wall then stays on this device only. */
export const firebaseReady = Boolean(firebaseConfig.apiKey && firebaseConfig.appId)
