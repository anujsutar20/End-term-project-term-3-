import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from 'firebase/firestore'
import { db } from './firebase.js'

const tasksRef = collection(db, 'tasks')

export async function fetchTasks(userId) {
  const q = query(tasksRef, where('userId', '==', userId))
  const snapshot = await getDocs(q)
  return snapshot.docs
    .map((item) => ({ id: item.id, ...item.data() }))
    .sort((a, b) => {
      const aOrder = Number.isFinite(a.order) ? a.order : Number.MAX_SAFE_INTEGER
      const bOrder = Number.isFinite(b.order) ? b.order : Number.MAX_SAFE_INTEGER
      if (aOrder !== bOrder) return aOrder - bOrder
      const aTime = a.createdAt?.seconds ?? 0
      const bTime = b.createdAt?.seconds ?? 0
      return aTime - bTime
    })
}

export async function createTask(userId, payload) {
  const docRef = await addDoc(tasksRef, {
    ...payload,
    userId,
    done: false,
    createdAt: serverTimestamp(),
  })
  return docRef.id
}

export async function updateTask(taskId, payload) {
  await updateDoc(doc(db, 'tasks', taskId), payload)
}

export async function deleteTask(taskId) {
  await deleteDoc(doc(db, 'tasks', taskId))
}
