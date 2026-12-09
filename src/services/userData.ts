import { addDoc, collection, deleteDoc, doc, getDocs, serverTimestamp, setDoc } from 'firebase/firestore';
import { db } from './firebase';
import type { ContentItem } from '../types';

const keyFor = (item: ContentItem) => `${item.type}_${item.id}`;

export async function setFavorite(uid: string, item: ContentItem, active: boolean) {
  if (!db) throw new Error('Firebase is not configured.');
  const ref = doc(db, 'users', uid, 'favorites', keyFor(item));
  if (!active) return deleteDoc(ref);
  return setDoc(ref, {
    contentId: item.id, slug: item.slug, type: item.type,
    titleTe: item.titleTe, titleEn: item.titleEn, savedAt: serverTimestamp(),
  });
}

export async function listFavorites(uid: string) {
  if (!db) return [];
  const snapshot = await getDocs(collection(db, 'users', uid, 'favorites'));
  return snapshot.docs.map(entry => ({ id: entry.id, ...entry.data() }));
}

export async function recordRecentlyViewed(uid: string, item: ContentItem) {
  if (!db) return;
  await setDoc(doc(db, 'users', uid, 'recentlyViewed', keyFor(item)), {
    contentId: item.id, slug: item.slug, type: item.type,
    titleTe: item.titleTe, titleEn: item.titleEn, viewedAt: serverTimestamp(),
  });
}

export async function saveContactMessage(values: { name: string; email: string; message: string }) {
  if (!db) throw new Error('Firebase is not configured.');
  await addDoc(collection(db, 'contactMessages'), { ...values, status: 'new', createdAt: serverTimestamp() });
}
