// Notification Service - Gestion des notifications
// À connecter à Firebase Firestore quand la configuration sera prête

export type NotificationType = 'like' | 'comment' | 'follow' | 'mention';

export interface Notification {
  id: string;
  userId: string; // Destinataire de la notification
  type: NotificationType;
  title: string;
  message: string;
  fromUserId?: string; // ID de l'utilisateur qui a déclenché la notification
  fromUsername?: string;
  reviewId?: string;
  reviewTitle?: string;
  read: boolean;
  createdAt: Date;
}

class NotificationService {
  // Récupérer les notifications d'un utilisateur
  async getUserNotifications(userId: string): Promise<Notification[]> {
    // TODO: Implémenter avec Firebase
    console.log(`Get notifications for user ${userId}`);
    return [];
  }

  // Marquer une notification comme lue
  async markAsRead(notificationId: string): Promise<void> {
    // TODO: Implémenter avec Firebase
    console.log(`Mark notification ${notificationId} as read`);
  }

  // Marquer toutes les notifications comme lues
  async markAllAsRead(userId: string): Promise<void> {
    // TODO: Implémenter avec Firebase
    console.log(`Mark all notifications as read for user ${userId}`);
  }

  // Compter les notifications non lues
  async getUnreadCount(userId: string): Promise<number> {
    // TODO: Implémenter avec Firebase
    console.log(`Get unread count for user ${userId}`);
    return 0;
  }

  // Créer une notification (utilisé par d'autres services)
  async createNotification(notification: Omit<Notification, 'id' | 'createdAt' | 'read'>): Promise<string> {
    // TODO: Implémenter avec Firebase
    console.log('Create notification:', notification);
    return 'temp-id';
  }

  // Supprimer une notification
  async deleteNotification(notificationId: string): Promise<void> {
    // TODO: Implémenter avec Firebase
    console.log(`Delete notification ${notificationId}`);
  }
}

export const notificationService = new NotificationService();
