// useNotifications - Composable pour gérer les notifications dans les composants
// À connecter à Firebase Firestore quand la configuration sera prête

import { ref, computed, onMounted, onUnmounted } from 'vue';
import { notificationService, Notification } from './notificationService';

export function useNotifications(userId: string) {
  const notifications = ref<Notification[]>([]);
  const unreadCount = ref(0);
  const loading = ref(false);
  const error = ref<string | null>(null);

  // Récupérer les notifications
  const fetchNotifications = async () => {
    loading.value = true;
    error.value = null;
    try {
      notifications.value = await notificationService.getUserNotifications(userId);
      unreadCount.value = await notificationService.getUnreadCount(userId);
    } catch (e) {
      error.value = 'Erreur lors de la récupération des notifications';
      console.error(e);
    } finally {
      loading.value = false;
    }
  };

  // Marquer comme lue
  const markAsRead = async (notificationId: string) => {
    try {
      await notificationService.markAsRead(notificationId);
      const notification = notifications.value.find(n => n.id === notificationId);
      if (notification) {
        notification.read = true;
        unreadCount.value = Math.max(0, unreadCount.value - 1);
      }
    } catch (e) {
      console.error('Erreur lors du marquage comme lu:', e);
    }
  };

  // Marquer tout comme lu
  const markAllAsRead = async () => {
    try {
      await notificationService.markAllAsRead(userId);
      notifications.value.forEach(n => n.read = true);
      unreadCount.value = 0;
    } catch (e) {
      console.error('Erreur lors du marquage tout comme lu:', e);
    }
  };

  // Supprimer une notification
  const deleteNotification = async (notificationId: string) => {
    try {
      await notificationService.deleteNotification(notificationId);
      notifications.value = notifications.value.filter(n => n.id !== notificationId);
      const notification = notifications.value.find(n => n.id === notificationId);
      if (notification && !notification.read) {
        unreadCount.value = Math.max(0, unreadCount.value - 1);
      }
    } catch (e) {
      console.error('Erreur lors de la suppression:', e);
    }
  };

  // Notifications non lues
  const unreadNotifications = computed(() =>
    notifications.value.filter(n => !n.read)
  );

  // Notifications triées par date (plus récent en premier)
  const sortedNotifications = computed(() =>
    [...notifications.value].sort((a, b) =>
      b.createdAt.getTime() - a.createdAt.getTime()
    )
  );

  // Charger au montage
  onMounted(() => {
    fetchNotifications();
  });

  return {
    notifications: sortedNotifications,
    unreadNotifications,
    unreadCount,
    loading,
    error,
    fetchNotifications,
    markAsRead,
    markAllAsRead,
    deleteNotification,
  };
}
