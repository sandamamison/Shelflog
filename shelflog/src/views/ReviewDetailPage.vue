<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/tabs/home" />
        </ion-buttons>
        <ion-title>Détail de la review</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true">
      <div v-if="loading" class="loading">
        <ion-spinner />
        <p>Chargement...</p>
      </div>

      <div v-else-if="!review" class="error">
        <p>Review non trouvée</p>
      </div>

      <div v-else class="review-detail">
        <!-- Media Type Badge -->
        <div class="media-badge">
          <ion-icon :icon="getMediaIcon(review.mediaType)" />
          <span>{{ getMediaTypeLabel(review.mediaType) }}</span>
        </div>

        <!-- Title and Rating -->
        <h1 class="review-title">{{ review.title }}</h1>
        <div class="rating">
          <ion-icon :icon="star" />
          <span>{{ review.rating }}/5</span>
        </div>

        <!-- Author -->
        <p class="author">Par {{ review.username }}</p>

        <!-- Description -->
        <div class="description">
          <h3>Description</h3>
          <p>{{ review.description }}</p>
        </div>

        <!-- Photos -->
        <div class="photos" v-if="review.photoUrls && review.photoUrls.length > 0">
          <h3>Photos</h3>
          <div class="photos-grid">
            <img
              v-for="(photo, index) in review.photoUrls"
              :key="index"
              :src="photo"
              alt="Review photo"
              class="photo"
            />
          </div>
        </div>

        <!-- Actions -->
        <div class="actions">
          <button class="action-btn" @click="toggleLike">
            <ion-icon :icon="isLiked ? heart : heartOutline" :color="isLiked ? 'danger' : 'medium'" />
            <span>{{ review.likesCount }} J'aime</span>
          </button>
        </div>

        <!-- Comments Section -->
        <CommentSection
          :review-id="review.id"
          :comments="comments"
          :current-user-id="currentUserId"
          @add-comment="handleAddComment"
          @delete-comment="handleDeleteComment"
        />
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
  IonIcon,
  IonSpinner,
} from '@ionic/vue';
import {
  filmOutline,
  gameControllerOutline,
  musicalNotesOutline,
  bookOutline,
  star,
  heart,
  heartOutline,
} from 'ionicons/icons';
import CommentSection from '../components/CommentSection.vue';
import { Review, Comment, socialService } from '../services/socialService';

const route = useRoute();
const router = useRouter();

const reviewId = computed(() => route.params.id as string);
const currentUserId = ref<string>('');
const review = ref<Review | null>(null);
const comments = ref<Comment[]>([]);
const loading = ref(true);

onMounted(async () => {
  // TODO: Récupérer l'ID utilisateur depuis Firebase Auth
  // currentUserId.value = await getCurrentUserId();

  // TODO: Charger la review depuis Firebase
  // review.value = await reviewService.getReviewById(reviewId.value);

  // TODO: Charger les commentaires depuis Firebase
  // comments.value = await socialService.getComments(reviewId.value);

  loading.value = false;
});

const isLiked = computed(() => {
  return currentUserId.value && review.value?.likedBy?.includes(currentUserId.value);
});

const getMediaIcon = (mediaType: string) => {
  switch (mediaType) {
    case 'movie': return filmOutline;
    case 'game': return gameControllerOutline;
    case 'music': return musicalNotesOutline;
    case 'book': return bookOutline;
    default: return filmOutline;
  }
};

const getMediaTypeLabel = (mediaType: string) => {
  switch (mediaType) {
    case 'movie': return 'Film';
    case 'game': return 'Jeu';
    case 'music': return 'Musique';
    case 'book': return 'Livre';
    default: return 'Autre';
  }
};

const toggleLike = async () => {
  if (!review.value || !currentUserId.value) return;

  // TODO: Implémenter avec socialService
  if (isLiked.value) {
    await socialService.unlikeReview(review.value.id, currentUserId.value);
    review.value.likesCount--;
    review.value.likedBy = review.value.likedBy?.filter(id => id !== currentUserId.value);
  } else {
    await socialService.likeReview(review.value.id, currentUserId.value);
    review.value.likesCount++;
    review.value.likedBy = [...(review.value.likedBy || []), currentUserId.value];
  }
};

const handleAddComment = async (content: string) => {
  if (!review.value || !currentUserId.value) return;

  // TODO: Implémenter avec socialService
  const comment = await socialService.addComment(
    review.value.id,
    currentUserId.value,
    'Username', // TODO: Récupérer le username depuis Firebase
    content
  );
  comments.value.push(comment);
  if (review.value) {
    review.value.commentsCount++;
  }
};

const handleDeleteComment = async (commentId: string) => {
  // TODO: Implémenter avec socialService
  await socialService.deleteComment(commentId);
  comments.value = comments.value.filter(c => c.id !== commentId);
  if (review.value) {
    review.value.commentsCount--;
  }
};
</script>

<style scoped>
.loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 32px;
  color: var(--ion-color-medium);
}

.error {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 32px;
  color: var(--ion-color-medium);
}

.review-detail {
  padding: 16px;
}

.media-badge {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  background: var(--ion-color-light);
  border-radius: 20px;
  font-size: 14px;
  font-weight: 600;
  align-self: flex-start;
  margin-bottom: 16px;
}

.media-badge ion-icon {
  font-size: 20px;
  color: var(--ion-color-primary);
}

.review-title {
  margin: 0 0 8px 0;
  font-size: 24px;
  font-weight: 700;
}

.rating {
  display: flex;
  align-items: center;
  gap: 4px;
  color: var(--ion-color-warning);
  font-weight: 600;
  font-size: 18px;
  margin-bottom: 8px;
}

.author {
  color: var(--ion-color-medium);
  margin-bottom: 24px;
}

.description {
  margin-bottom: 24px;
}

.description h3 {
  margin: 0 0 8px 0;
  font-size: 18px;
  font-weight: 600;
}

.description p {
  margin: 0;
  line-height: 1.6;
  color: var(--ion-color-dark);
}

.photos {
  margin-bottom: 24px;
}

.photos h3 {
  margin: 0 0 12px 0;
  font-size: 18px;
  font-weight: 600;
}

.photos-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 12px;
}

.photo {
  width: 100%;
  height: 150px;
  object-fit: cover;
  border-radius: 12px;
}

.actions {
  display: flex;
  gap: 16px;
  margin-bottom: 24px;
  padding-bottom: 24px;
  border-bottom: 1px solid var(--ion-color-light);
}

.action-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 24px;
  background: var(--ion-color-light);
  border: none;
  border-radius: 24px;
  color: var(--ion-color-medium);
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;
}

.action-btn:active {
  background: var(--ion-color-light-shade);
}

.action-btn ion-icon {
  font-size: 20px;
}
</style>
