<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>ShelfLog</ion-title>
        <ion-buttons slot="end">
          <ion-button @click="goToNotifications">
            <ion-icon :icon="notificationsOutline" />
            <ion-badge v-if="unreadCount > 0" color="danger">{{ unreadCount }}</ion-badge>
          </ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">ShelfLog</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="home-content">
        <!-- Section Catégories -->
        <div class="section">
          <h2>Explorer par catégorie</h2>
          <div class="categories-grid">
            <div class="category-card" @click="goToCategory('movie')">
              <ion-icon :icon="filmOutline" />
              <span>Films</span>
            </div>
            <div class="category-card" @click="goToCategory('game')">
              <ion-icon :icon="gameControllerOutline" />
              <span>Jeux</span>
            </div>
            <div class="category-card" @click="goToCategory('music')">
              <ion-icon :icon="musicalNotesOutline" />
              <span>Musique</span>
            </div>
            <div class="category-card" @click="goToCategory('book')">
              <ion-icon :icon="bookOutline" />
              <span>Livres</span>
            </div>
          </div>
        </div>

        <!-- Section Reviews récentes -->
        <div class="section">
          <div class="section-header">
            <h2>Reviews récentes</h2>
            <ion-button fill="clear" size="small">Voir tout</ion-button>
          </div>

          <div v-if="loading" class="loading">
            <ion-spinner />
            <p>Chargement...</p>
          </div>

          <div v-else-if="reviews.length === 0" class="empty-state">
            <ion-icon :icon="documentTextOutline" />
            <p>Aucune review pour le moment</p>
          </div>

          <div v-else class="reviews-list">
            <ReviewCard
              v-for="review in reviews"
              :key="review.id"
              :review="review"
              :current-user-id="currentUserId"
              @click="goToReviewDetail"
              @like="handleLike"
              @comment="handleComment"
            />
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
  IonBadge,
  IonSpinner,
} from '@ionic/vue';
import {
  notificationsOutline,
  filmOutline,
  gameControllerOutline,
  musicalNotesOutline,
  bookOutline,
  documentTextOutline,
} from 'ionicons/icons';
import ReviewCard from '../components/ReviewCard.vue';
import { Review } from '../services/socialService';

const router = useRouter();

const currentUserId = ref<string>('');
const reviews = ref<Review[]>([]);
const loading = ref(true);
const unreadCount = ref(0);

onMounted(async () => {
  // TODO: Récupérer l'ID utilisateur depuis Firebase Auth
  // currentUserId.value = await getCurrentUserId();

  // TODO: Charger les reviews depuis Firebase
  // reviews.value = await reviewService.getRecentReviews();
  loading.value = false;

  // TODO: Charger le nombre de notifications non lues
  // unreadCount.value = await notificationService.getUnreadCount(currentUserId.value);
});

const goToNotifications = () => {
  router.push('/tabs/notifications');
};

const goToCategory = (mediaType: string) => {
  router.push(`/tabs/category/${mediaType}`);
};

const goToReviewDetail = (reviewId: string) => {
  router.push(`/tabs/review/${reviewId}`);
};

const handleLike = async (reviewId: string, isLiked: boolean) => {
  // TODO: Implémenter avec socialService
  console.log('Like review:', reviewId, isLiked);
};

const handleComment = (reviewId: string) => {
  goToReviewDetail(reviewId);
};
</script>

<style scoped>
.home-content {
  padding: 16px;
}

.section {
  margin-bottom: 32px;
}

.section h2 {
  margin: 0 0 16px 0;
  font-size: 20px;
  font-weight: 600;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.categories-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.category-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: var(--ion-color-light);
  border-radius: 12px;
  cursor: pointer;
  transition: transform 0.2s;
}

.category-card:active {
  transform: scale(0.95);
}

.category-card ion-icon {
  font-size: 32px;
  color: var(--ion-color-primary);
  margin-bottom: 8px;
}

.category-card span {
  font-weight: 600;
  color: var(--ion-color-dark);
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

.reviews-list {
  display: flex;
  flex-direction: column;
}
</style>
