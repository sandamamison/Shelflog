import { collection, addDoc, serverTimestamp, type Timestamp, doc, updateDoc, deleteDoc } from 'firebase/firestore';
import { db } from './firebaseConfig';
import type { CreateReviewInput, Review } from '../types/models';


// Constante pour la limite (environ 900 000 caractères pour avoir de la marge)
const MAX_TOTAL_PHOTOS_CHARS = 900_000;

export async function createReview(
  authorId: string,
  authorName: string,
  authorAvatar: string,
  input: CreateReviewInput
): Promise<string> {

  // 1. Vérification de la taille des photos
  const totalChars = input.photoUrls.reduce((sum, url) => sum + url.length, 0);
  if (totalChars > MAX_TOTAL_PHOTOS_CHARS) {
    throw new Error("Les photos sont trop lourdes pour être enregistrées (limite Firestore). Essayez avec moins de photos.");
  }

  // 2. Préparation des données
  const newReview = {
    ...input,
    authorId,
    authorName,
    authorAvatar,
    likesCount: 0,
    commentsCount: 0,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp()
  };

  // 3. Enregistrement dans Firestore
  try {
    const docRef = await addDoc(collection(db, 'reviews'), newReview);
    return docRef.id;
  } catch (error: any) {
    console.error("Erreur création review:", error);
    throw new Error("Impossible de publier la review. Vérifiez votre connexion.");
  }
}

export async function updateReview(
  reviewId: string,
  input: Partial<CreateReviewInput>
): Promise<void> {
  // Si des photos sont modifiées, on vérifie la taille
  if (input.photoUrls) {
    const totalChars = input.photoUrls.reduce((sum, url) => sum + url.length, 0);
    if (totalChars > MAX_TOTAL_PHOTOS_CHARS) {
      throw new Error("Les photos sont trop lourdes pour être enregistrées.");
    }
  }

  try {
    const reviewRef = doc(db, 'reviews', reviewId);
    await updateDoc(reviewRef, {
      ...input,
      updatedAt: serverTimestamp()
    });
  } catch (error) {
    console.error("Erreur update:", error);
    throw new Error("Impossible de modifier la review.");
  }
}

/**
 * Supprime une review.
 * Comme les photos sont dans le document (Base64), elles sont supprimées en même temps.
 */
export async function deleteReview(reviewId: string): Promise<void> {
  try {
    const reviewRef = doc(db, 'reviews', reviewId);
    await deleteDoc(reviewRef);
  } catch (error) {
    console.error("Erreur delete:", error);
    throw new Error("Impossible de supprimer la review.");
  }
}
