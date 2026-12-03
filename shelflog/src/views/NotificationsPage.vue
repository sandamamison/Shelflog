<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>Notifications</ion-title>
        <ion-buttons slot="end" v-if="unreadCount > 0">
          <ion-button @click="markAllAsRead" fill="clear">
            Tout marquer comme lu
          </ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">Notifications</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="notifications-content">
        <div v-if="loading" class="loading">
          <ion-spinner />
          <p>Chargement...</p>
        </div>

        <div v-else-if="notifications.length === 0" class="empty-state">
          <ion-icon :icon="notificationsOffOutline" />
          <p>Aucune notification</p>
        </div>

        <div v-else class="notifications-list">
          <div
            v-for="notification in notifications"
            :key="notification.id"
            class="notification-item"
            :class="{ unread: !notification.read }"
            @click="handleNotificationClick(notification)"
          >
            <div class="notification-icon">
              <ion-icon :icon="getNotificationIcon(notification.type)" />
            </div>
            <div class="notification-content">
              <h4>{{ notification.title }}</h4>
              <p>{{ notification.message }}</p>
              <span class="time">{{ formatTime(notification.createdAt) }}</span>
            </div>
            <button
              class="delete-btn"
              @click.stop="deleteNotification(notification.id)"
            >
              <ion-icon :icon="closeOutline" />
            </button>
          </div>
        </div>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButtons,
  IonButton,
  IonIcon,
  IonSpinner,
} from '@ionic/vue';
import {
  notificationsOffOutline,
  heartOutline,
  chatbubbleOutline,
  personAddOutline,
  atOutline,
  closeOutline,
} from 'ionicons/icons';
import { useNotifications } from '../services/useNotifications';
import { Notification } from '../services/notificationService';

const router = useRouter();

// TODO: Récupérer l'ID utilisateur depuis Firebase Auth
const currentUserId = ref<string>('user-id-placeholder');

const {
  notifications,
  unreadCount,
  loading,
  fetchNotifications,
  markAsRead,
  markAllAsRead,
  deleteNotification,
} = useNotifications(currentUserId.value);

onMounted(() => {
  fetchNotifications();
});

const getNotificationIcon = (type: string) => {
  switch (type) {
    case 'like': return heartOutline;
    case 'comment': return chatbubbleOutline;
    case 'follow': return personAddOutline;
    case 'mention': return atOutline;
    default: return heartOutline;
  }
};

const formatTime = (date: Date) => {
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);

  if (minutes < 1) return 'À l\'instant';
  if (minutes < 60) return `Il y a ${minutes} min`;
  if (hours < 24) return `Il y a ${hours} h`;
  if (days < 7) return `Il y a ${days} j`;
  return date.toLocaleDateString('fr-FR');
};

const handleNotificationClick = async (notification: Notification) => {
  if (!notification.read) {
    await markAsRead(notification.id);
  }

  // Naviguer vers la review si applicable
  if (notification.reviewId) {
    router.push(`/tabs/review/${notification.reviewId}`);
  }
};
</script>

<style scoped>
.notifications-content {
  padding: 16px;
}

.loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 32px;
  color: var(--ion-color-medium);
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 32px;
  color: var(--ion-color-medium);
}

.empty-state ion-icon {
  font-size: 48px;
  margin-bottom: 16px;
}

.notifications-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.notification-item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 16px;
  background: var(--ion-color-light);
  border-radius: 12px;
  cursor: pointer;
  transition: background 0.2s;
}

.notification-item:active {
  background: var(--ion-color-light-shade);
}

.notification-item.unread {
  background: var(--ion-color-primary-tint);
  border-left: 4px solid var(--ion-color-primary);
}

.notification-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  background: var(--ion-color-primary);
  border-radius: 50%;
  flex-shrink: 0;
}

.notification-icon ion-icon {
  color: white;
  font-size: 20px;
}

.notification-content {
  flex: 1;
  min-width: 0;
}

.notification-content h4 {
  margin: 0 0 4px 0;
  font-size: 14px;
  font-weight: 600;
  color: var(--ion-color-dark);
}

.notification-content p {
  margin: 0 0 4px 0;
  font-size: 13px;
  color: var(--ion-color-medium);
  line-height: 1.4;
}

.notification-content .time {
  font-size: 11px;
  color: var(--ion-color-medium);
}

.delete-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  background: none;
  border: none;
  color: var(--ion-color-medium);
  cursor: pointer;
  padding: 0;
  flex-shrink: 0;
}

.delete-btn:active {
  color: var(--ion-color-danger);
}

.delete-btn ion-icon {
  font-size: 20px;
}
</style>
