// Shared blessings wall in Cloud Firestore. Imported lazily by BlessingsCard, so the Firebase SDK
// never weighs down the first load. Writes are checked by firestore.rules.
import { getApps, initializeApp } from 'firebase/app'
import { addDoc, collection, connectFirestoreEmulator, getFirestore, limit, onSnapshot, orderBy, query, serverTimestamp } from 'firebase/firestore'
import { firebaseConfig } from './firebase'

const app = getApps()[0] ?? initializeApp(firebaseConfig) // survives a dev hot reload
const db = getFirestore(app)

// Local testing only: VITE_FIRESTORE_EMULATOR=127.0.0.1:8080 talks to the emulator instead.
const emulator = import.meta.env.VITE_FIRESTORE_EMULATOR
if (emulator) {
  const [host, port] = emulator.split(':')
  connectFirestoreEmulator(db, host, Number(port))
}

const blessings = collection(db, 'blessings')

/**
 * Live list of the newest wishes. A guest's own wish shows up at once, before the server
 * confirms it, and vanishes again if it's rejected. Returns the unsubscribe function.
 */
export function watchBlessings(max, onData, onError) {
  const q = query(blessings, orderBy('createdAt', 'desc'), limit(max))
  return onSnapshot(
    q,
    (snap) => onData(snap.docs.map((d) => ({ id: d.id, name: String(d.get('name') ?? ''), msg: String(d.get('msg') ?? '') }))),
    onError,
  )
}

/** Settles when the server accepts the wish or rejects it. Offline, it waits for the connection. */
export function addBlessing({ name, msg }) {
  return addDoc(blessings, { name, msg, createdAt: serverTimestamp() })
}
