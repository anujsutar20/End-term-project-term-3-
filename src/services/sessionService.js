import {
  addDoc,
  collection,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  where,
} from 'firebase/firestore'
import { db } from './firebase.js'

const sessionsRef = collection(db, 'sessions')

export async function logSession(userId, payload) {
  await addDoc(sessionsRef, {
    userId,
    ...payload,
    createdAt: serverTimestamp(),
  })
}

export async function fetchSessions(userId) {
  const q = query(
    sessionsRef,
    where('userId', '==', userId),
    orderBy('completedAt', 'desc'),
  )
  const snapshot = await getDocs(q)
  return snapshot.docs.map((item) => ({ id: item.id, ...item.data() }))
}
