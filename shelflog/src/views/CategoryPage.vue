<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/tabs/home" />
        </ion-buttons>
        <ion-title>{{ categoryTitle }}</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">{{ categoryTitle }}</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="category-content">
        <div v-if="loading" class="loading">
          <ion-spinner />
          <p>Chargement...</p>
        </div>

        <div v-else-if="reviews.length === 0" class="empty-state">
          <ion-icon :icon="documentTextOutline" />
          <p>Aucune review dans cette catégorie</p>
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
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButtons,
  IonBackButton,
  IonSpinner,
  IonIcon,
} from '@ionic/vue';
import { documentTextOutline } from 'ionicons/icons';
import ReviewCard from '../components/ReviewCard.vue';
import { Review } from '../services/socialService';

const route = useRoute();
const router = useRouter();

const mediaType = computed(() => route.params.mediaType as string);
const currentUserId = ref<string>('');
const reviews = ref<Review[]>([]);
const loading = ref(true);

const categoryTitle = computed(() => {
  switch (mediaType.value) {
    case 'movie': return 'Films';
    case 'game': return 'Jeux vidéo';
    case 'music': return 'Musique';
    case 'book': return 'Livres';
    default: return 'Catégorie';
  }
});

onMounted(async () => {
  // TODO: Récupérer l'ID utilisateur depuis Firebase Auth
  // currentUserId.value = await getCurrentUserId();

  // TODO: Charger les reviews de cette catégorie depuis Firebase
  // reviews.value = await reviewService.getReviewsByCategory(mediaType.value);
  loading.value = false;
});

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
.category-content {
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

.reviews-list {
  display: flex;
  flex-direction: column;
}
</style>
