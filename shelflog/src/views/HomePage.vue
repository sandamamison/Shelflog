<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>ShelfLog</ion-title>
        <ion-buttons slot="end">
          <ion-button routerLink="/tabs/notifications">
            <ion-icon slot="icon-only" :icon="notificationsOutline"></ion-icon>
          </ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <!-- Sélecteur de vue -->
      <ion-segment v-model="currentTab" class="ion-margin-bottom">
        <ion-segment-button value="public">Fil Public</ion-segment-button>
        <ion-segment-button value="mine">Mes Logs</ion-segment-button>
      </ion-segment>

      <!-- Statistiques rapides -->
      <ion-card class="stats-card ion-margin-bottom">
        <ion-card-content class="ion-text-center">
          <h2>{{ filteredReviews.length }}</h2>
          <p>Reviews {{ currentTab === 'mine' ? 'publiées' : 'dans le fil' }}</p>
        </ion-card-content>
      </ion-card>

      <!-- Boucle sur les catégories -->
      <div v-for="category in categories" :key="category.type" class="category-section">
        <div class="section-header">
          <h3>{{ category.label }}</h3>
          <ion-button fill="clear" size="small" @click="goToCategory(category.type)">
            Voir tout
          </ion-button>
        </div>

        <div class="reviews-list">
          <div
            v-for="review in getReviewsByCategory(category.type)"
            :key="review.id"
            class="review-card"
            @click="goToDetail(review.id)"
          >
            <img
              v-if="review.photoUrls && review.photoUrls.length > 0"
              :src="review.photoUrls[0]"
              class="cover-img"
              alt="cover"
            />
            <div class="review-content">
              <h4>{{ review.title }}</h4>
              <p class="author">Par {{ review.authorName }}</p>
              <div class="rating">
                <ion-icon :icon="star" color="warning"></ion-icon>
                {{ review.rating }}/10
              </div>
            </div>
          </div>

          <div
            v-if="getReviewsByCategory(category.type).length === 0"
            class="ion-padding ion-text-center empty-state"
          >
            <p>Aucune review pour le moment.</p>
          </div>
        </div>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed } from 'vue';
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
  IonSegment,
  IonSegmentButton,
  IonCard,
  IonCardContent,
} from '@ionic/vue';
import { notificationsOutline, star } from 'ionicons/icons';
import type { Review, MediaType } from '../types/models';
import { listenToReviews } from '../services/reviewService';
import { useAuth } from '../composables/useAuth';

const router = useRouter();
const { user } = useAuth();

const currentTab = ref<'public' | 'mine'>('public');
const allReviews = ref<Review[]>([]);

const categories: { type: MediaType; label: string }[] = [
  { type: 'movie', label: 'Films' },
  { type: 'game', label: 'Jeux' },
  { type: 'music', label: 'Musiques' },
  { type: 'book', label: 'Livres' },
];

// ⏱️ Écoute temps réel
let unsubscribeReviews: (() => void) | null = null;

onMounted(() => {
  unsubscribeReviews = listenToReviews((data) => {
    allReviews.value = data;
  });
});

onUnmounted(() => {
  if (unsubscribeReviews) {
    unsubscribeReviews();
    unsubscribeReviews = null;
  }
});

// 🔍 Filtre Public vs Mes Logs
const filteredReviews = computed(() => {
  if (currentTab.value === 'mine' && user.value) {
    return allReviews.value.filter((r) => r.authorId === user.value!.uid);
  }
  return allReviews.value;
});

// 📂 Filtre par catégorie (top 5)
const getReviewsByCategory = (type: MediaType) => {
  return filteredReviews.value.filter((r) => r.mediaType === type).slice(0, 5);
};

// 🧭 Navigation
const goToDetail = (id: string) => {
  router.push(`/tabs/review/${id}`);
};

const goToCategory = (type: MediaType) => {
  router.push(`/tabs/category/${type}`);
};
</script>

<style scoped>
.stats-card {
  background: var(--ion-color-light);
  border-radius: 8px;
}
.stats-card h2 {
  margin: 0;
  font-size: 2rem;
  color: var(--ion-color-primary);
}
.stats-card p {
  margin: 0;
  font-size: 0.85rem;
  color: var(--ion-color-medium);
}
.category-section {
  margin-bottom: 1.5rem;
}
.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 1rem;
}
.section-header h3 {
  margin: 0;
  font-size: 1.15rem;
  font-weight: bold;
}
.reviews-list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-top: 0.5rem;
}
.review-card {
  display: flex;
  background: var(--ion-color-light);
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  height: 100px;
  cursor: pointer;
  transition: transform 0.15s ease;
}
.review-card:hover {
  transform: scale(1.01);
}
.cover-img {
  width: 80px;
  object-fit: cover;
}
.review-content {
  padding: 0.5rem 1rem;
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
}
.review-content h4 {
  margin: 0;
  font-size: 1rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.author {
  font-size: 0.8rem;
  color: var(--ion-color-medium);
  margin: 0.2rem 0;
}
.rating {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  font-weight: bold;
  font-size: 0.9rem;
  color: var(--ion-color-dark);
}
.empty-state {
  font-size: 0.85rem;
  color: var(--ion-color-medium);
}
</style>
