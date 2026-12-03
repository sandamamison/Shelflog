// Social Service - Gestion des likes et commentaires
// À connecter à Firebase Firestore quand la configuration sera prête

export interface Comment {
  id: string;
  reviewId: string;
  userId: string;
  username: string;
  content: string;
  createdAt: Date;
}

export interface Review {
  id: string;
  title: string;
  description: string;
  mediaType: 'movie' | 'game' | 'music' | 'book';
  rating: number;
  photoUrls: string[];
  userId: string;
  username: string;
  likesCount: number;
  commentsCount: number;
  createdAt: Date;
  likedBy?: string[]; // IDs des utilisateurs qui ont liké
}

class SocialService {
  // Likes
  async likeReview(reviewId: string, userId: string): Promise<void> {
    // TODO: Implémenter avec Firebase
    console.log(`Like review ${reviewId} by user ${userId}`);
  }

  async unlikeReview(reviewId: string, userId: string): Promise<void> {
    // TODO: Implémenter avec Firebase
    console.log(`Unlike review ${reviewId} by user ${userId}`);
  }

  async hasUserLikedReview(reviewId: string, userId: string): Promise<boolean> {
    // TODO: Implémenter avec Firebase
    return false;
  }

  // Commentaires
  async addComment(reviewId: string, userId: string, username: string, content: string): Promise<Comment> {
    // TODO: Implémenter avec Firebase
    console.log(`Add comment to review ${reviewId} by user ${userId}`);
    return {
      id: 'temp-id',
      reviewId,
      userId,
      username,
      content,
      createdAt: new Date(),
    };
  }

  async getComments(reviewId: string): Promise<Comment[]> {
    // TODO: Implémenter avec Firebase
    console.log(`Get comments for review ${reviewId}`);
    return [];
  }

  async deleteComment(commentId: string): Promise<void> {
    // TODO: Implémenter avec Firebase
    console.log(`Delete comment ${commentId}`);
  }
}

export const socialService = new SocialService();
