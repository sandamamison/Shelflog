import { collection, addDoc, serverTimestamp, type Timestamp, doc, updateDoc, deleteDoc, query, orderBy, getDocs, onSnapshot } from 'firebase/firestore';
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

export async function getReviews(mediaType?: MediaType): Promise<Review[]> {
  try {
    const reviewsRef = collection(db, 'reviews');

    // Si on précise un type (movie, game...), on filtre
    let q;
    if (mediaType) {
      q = query(reviewsRef, where('mediaType', '==', mediaType), orderBy('createdAt', 'desc'));
    } else {
      q = query(reviewsRef, orderBy('createdAt', 'desc'));
    }

    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as Review[];

  } catch (error) {
    console.error("Erreur getReviews:", error);
    return [];
  }
}


export function listenToReviews(callback: (reviews: Review[]) => void) {
  const reviewsRef = collection(db, 'reviews');
  const q = query(reviewsRef, orderBy('createdAt', 'desc'));

  // onSnapshot renvoie une fonction de "unsubscribe"
  return onSnapshot(q, (snapshot) => {
    const reviews = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as Review[];

    callback(reviews);
  }, (error) => {
    console.error("Erreur d'écoute Firestore:", error);
  });
}
