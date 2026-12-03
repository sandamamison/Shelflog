import type { Timestamp } from 'firebase/firestore';

// ─────────────────────────────────────────────
// Constantes partagées (source de vérité unique)
// ─────────────────────────────────────────────

export const MEDIA_TYPES = ['movie', 'game', 'music', 'book'] as const;
export type MediaType = typeof MEDIA_TYPES[number];
// → 'movie' | 'game' | 'music' | 'book'

export const REVIEW_STATUSES = ['completed', 'in_progress', 'todo', 'dropped'] as const;
export type ReviewStatus = typeof REVIEW_STATUSES[number];
// → 'completed' | 'in_progress' | 'todo' | 'dropped'

export const NOTIFICATION_TYPES = ['like', 'comment'] as const;
export type NotificationType = typeof NOTIFICATION_TYPES[number];

/** Limite Firestore : ~1 Mo par document. On garde une marge de sécurité. */
export const MAX_TOTAL_PHOTOS_CHARS = 900_000;
export const MAX_PHOTOS_PER_REVIEW = 4;

// ─────────────────────────────────────────────
// Users
// ─────────────────────────────────────────────

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  avatarUrl: string;   // '' par défaut
  bio: string;         // '' par défaut
  createdAt: Timestamp;
}

// ─────────────────────────────────────────────
// Reviews
// ─────────────────────────────────────────────

export interface Review {
  id: string;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  mediaType: MediaType;
  title: string;
  creator: string;     // '' si non renseigné
  status: ReviewStatus;
  rating: number;      // 0-10 (ou 0-5 si tu préfères, à figer MAINTENANT)
  reviewText: string;
  photoUrls: string[]; // [] si aucune photo ; data URLs base64 si photos
  likesCount: number;  // 0 à la création
  commentsCount: number; // 0 à la création
  createdAt: Timestamp;
  updatedAt: Timestamp;  // utile pour l'édition
}

/** Payload pour createReview : tout sauf ce que le service calcule lui-même. */
export type CreateReviewInput = Omit<
  Review,
  'id' | 'likesCount' | 'commentsCount' | 'createdAt' | 'updatedAt' | 'authorId' | 'authorName' | 'authorAvatar'
>;

// ─────────────────────────────────────────────
// Likes (sous-collection reviews/{id}/likes/{userId})
// ─────────────────────────────────────────────

export interface Like {
  userId: string;
  userName: string;
  createdAt: Timestamp;
}

// ─────────────────────────────────────────────
// Comments (sous-collection reviews/{id}/comments/{commentId})
// ─────────────────────────────────────────────

export interface Comment {
  id: string;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  text: string;
  createdAt: Timestamp;
}

// ─────────────────────────────────────────────
// Notifications
// ─────────────────────────────────────────────

export interface AppNotification {
  id: string;
  recipientId: string;
  senderId: string;
  senderName: string;
  type: NotificationType;
  reviewId: string;
  reviewTitle: string;
  isRead: boolean;
  createdAt: Timestamp;
}
