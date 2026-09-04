import { initializeApp, getApps, getApp } from 'firebase/app';
import {
  getFirestore,
  collection,
  onSnapshot,
  setDoc,
  doc,
  updateDoc,
  increment,
  query,
  orderBy,
  Firestore,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';
import { UploadedResource } from '../types';

let db: Firestore | null = null;

export function getDb(): Firestore {
  if (db) return db;

  const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
  
  if (firebaseConfig.firestoreDatabaseId && firebaseConfig.firestoreDatabaseId !== '(default)') {
    db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
  } else {
    db = getFirestore(app);
  }
  return db;
}

const COLLECTION_NAME = 'shared_notes';

/**
 * Subscribe to all community uploaded notes in real-time.
 * Every time any user anywhere uploads a note, this callback fires with updated notes.
 */
export function subscribeToSharedNotes(
  onUpdate: (notes: UploadedResource[]) => void,
  onError?: (error: Error) => void
): () => void {
  try {
    const firestore = getDb();
    const notesRef = collection(firestore, COLLECTION_NAME);
    const q = query(notesRef, orderBy('createdAt', 'desc'));

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const notes: UploadedResource[] = [];
        snapshot.forEach((docSnap) => {
          const data = docSnap.data();
          notes.push({
            id: docSnap.id,
            subject: data.subject,
            chapterId: data.chapterId,
            type: data.type || 'notes',
            title: data.title,
            description: data.description || '',
            author: data.author || 'Class 10 Student',
            date: data.date || new Date().toLocaleDateString(),
            fileData: data.fileData || undefined,
            fileType: data.fileType || undefined,
            fileName: data.fileName || undefined,
            fileSize: data.fileSize || undefined,
            notesText: data.notesText || undefined,
            customSections: data.customSections || undefined,
            keyFormulas: data.keyFormulas || undefined,
            examTips: data.examTips || undefined,
            likes: typeof data.likes === 'number' ? data.likes : 0,
            views: typeof data.views === 'number' ? data.views : 0,
            isUserUploaded: true,
          });
        });
        onUpdate(notes);
      },
      (err) => {
        console.warn('Firestore subscription warning/fallback:', err);
        if (onError) onError(err);
      }
    );

    return unsubscribe;
  } catch (err) {
    console.warn('Failed to subscribe to Firestore shared notes:', err);
    return () => {};
  }
}

/**
 * Upload a note to the cloud database so that anyone on any device can see and download it.
 */
export async function uploadNoteToCloud(note: UploadedResource): Promise<void> {
  try {
    const firestore = getDb();
    const docRef = doc(firestore, COLLECTION_NAME, note.id);
    
    // Clean undefined fields to keep Firestore payload clean
    const payload: Record<string, any> = {
      id: note.id,
      subject: note.subject,
      chapterId: note.chapterId,
      type: note.type,
      title: note.title,
      description: note.description,
      author: note.author,
      date: note.date,
      likes: note.likes || 1,
      views: note.views || 1,
      isUserUploaded: true,
      createdAt: Date.now(),
    };

    if (note.fileData) payload.fileData = note.fileData;
    if (note.fileType) payload.fileType = note.fileType;
    if (note.fileName) payload.fileName = note.fileName;
    if (note.fileSize) payload.fileSize = note.fileSize;
    if (note.notesText) payload.notesText = note.notesText;
    if (note.customSections) payload.customSections = note.customSections;
    if (note.keyFormulas && note.keyFormulas.length > 0) payload.keyFormulas = note.keyFormulas;
    if (note.examTips && note.examTips.length > 0) payload.examTips = note.examTips;

    await setDoc(docRef, payload);
  } catch (err) {
    console.error('Error saving note to Firestore:', err);
    throw err;
  }
}

/**
 * Increment like count in Firestore
 */
export async function likeCloudNote(noteId: string): Promise<void> {
  try {
    const firestore = getDb();
    const docRef = doc(firestore, COLLECTION_NAME, noteId);
    await updateDoc(docRef, {
      likes: increment(1),
    });
  } catch (err) {
    console.warn('Could not increment like on Firestore (may be sample note):', err);
  }
}

/**
 * Increment views count in Firestore
 */
export async function viewCloudNote(noteId: string): Promise<void> {
  try {
    const firestore = getDb();
    const docRef = doc(firestore, COLLECTION_NAME, noteId);
    await updateDoc(docRef, {
      views: increment(1),
    });
  } catch {
    // ignore
  }
}
