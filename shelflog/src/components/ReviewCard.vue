<template>
  <ion-card class="review-card" @click="handleClick">
    <ion-card-header>
      <div class="review-header">
        <div class="media-badge">
          <ion-icon :icon="getMediaIcon(review.mediaType)" />
          <span>{{ getMediaTypeLabel(review.mediaType) }}</span>
        </div>
        <div class="rating">
          <ion-icon :icon="star" />
          <span>{{ review.rating }}/5</span>
        </div>
      </div>
      <ion-card-title>{{ review.title }}</ion-card-title>
      <ion-card-subtitle>Par {{ review.username }}</ion-card-subtitle>
    </ion-card-header>

    <ion-card-content>
      <p class="description">{{ review.description }}</p>

      <div class="photos" v-if="review.photoUrls && review.photoUrls.length > 0">
        <img
          v-for="(photo, index) in review.photoUrls.slice(0, 3)"
          :key="index"
          :src="photo"
          alt="Review photo"
          class="photo-thumbnail"
        />
        <div v-if="review.photoUrls.length > 3" class="more-photos">
          +{{ review.photoUrls.length - 3 }}
        </div>
      </div>

      <div class="actions">
        <button class="action-btn" @click.stop="toggleLike">
          <ion-icon :icon="isLiked ? heart : heartOutline" :color="isLiked ? 'danger' : 'medium'" />
          <span>{{ review.likesCount }}</span>
        </button>
        <button class="action-btn" @click.stop="handleComment">
          <ion-icon :icon="chatbubbleOutline" />
          <span>{{ review.commentsCount }}</span>
        </button>
      </div>
    </ion-card-content>
  </ion-card>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import {
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonCardContent,
  IonIcon,
} from '@ionic/vue';
import {
  filmOutline,
  gameControllerOutline,
  musicalNotesOutline,
  bookOutline,
  star,
  heart,
  heartOutline,
  chatbubbleOutline,
} from 'ionicons/icons';
import { Review } from '../services/socialService';

interface Props {
  review: Review;
  currentUserId?: string;
}

const props = defineProps<Props>();
const emit = defineEmits(['click', 'like', 'comment']);

const isLiked = computed(() => {
  return props.currentUserId && props.review.likedBy?.includes(props.currentUserId);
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

const handleClick = () => {
  emit('click', props.review.id);
};

const toggleLike = () => {
  emit('like', props.review.id, isLiked.value);
};

const handleComment = () => {
  emit('comment', props.review.id);
};
</script>

<style scoped>
.review-card {
  margin: 12px;
  border-radius: 12px;
  cursor: pointer;
}

.review-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.media-badge {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 4px 8px;
  background: var(--ion-color-light);
  border-radius: 8px;
  font-size: 12px;
  font-weight: 600;
}

.rating {
  display: flex;
  align-items: center;
  gap: 4px;
  color: var(--ion-color-warning);
  font-weight: 600;
}

.description {
  margin: 12px 0;
  color: var(--ion-color-medium);
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.photos {
  display: flex;
  gap: 8px;
  margin: 12px 0;
}

.photo-thumbnail {
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: 8px;
}

.more-photos {
  width: 80px;
  height: 80px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--ion-color-light);
  border-radius: 8px;
  font-weight: 600;
  color: var(--ion-color-medium);
}

.actions {
  display: flex;
  gap: 16px;
  margin-top: 12px;
}

.action-btn {
  display: flex;
  align-items: center;
  gap: 4px;
  background: none;
  border: none;
  color: var(--ion-color-medium);
  cursor: pointer;
  font-size: 14px;
}

.action-btn ion-icon {
  font-size: 20px;
}
</style>
