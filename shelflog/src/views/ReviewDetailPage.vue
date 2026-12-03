<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button defaultHref="/tabs/home"></ion-back-button>
        </ion-buttons>
        <ion-title>Détail</ion-title>

        <!-- Boutons Modifier / Supprimer (visibles uniquement par l'auteur) -->
        <ion-buttons slot="end" v-if="review && user && review.authorId === user.uid">
          <ion-button color="primary" @click="goToEdit">
            <ion-icon slot="icon-only" :icon="createOutline"></ion-icon>
          </ion-button>
          <ion-button color="danger" @click="confirmDelete">
            <ion-icon slot="icon-only" :icon="trash"></ion-icon>
          </ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding" v-if="review">
      <!-- Galerie photos -->
      <div v-if="review.photoUrls && review.photoUrls.length > 0" class="photo-gallery">
        <img
          v-for="(url, index) in review.photoUrls"
          :key="index"
          :src="url"
          alt="Review photo"
        />
      </div>

      <!-- Infos principales -->
      <div class="review-header">
        <ion-badge :color="getCategoryColor(review.mediaType)">
          {{ formatMediaType(review.mediaType) }}
        </ion-badge>
        <h1>{{ review.title }}</h1>
        <h2 v-if="review.creator">{{ review.creator }}</h2>

        <div class="author-info">
          <img
            :src="review.authorAvatar || 'https://ionicframework.com/docs/img/demos/avatar.svg'"
            class="avatar"
            alt="avatar"
          />
          <span class="author-name">{{ review.authorName }}</span>
          <span class="date">{{ formatDate(review.createdAt) }}</span>
        </div>
      </div>

      <!-- Note et Statut -->
      <div class="review-stats ion-margin-vertical">
        <div class="stat-item">
          <span class="label">Note</span>
          <span class="value rating">{{ review.rating }} / 10</span>
        </div>
        <div class="stat-item">
          <span class="label">Statut</span>
          <span class="value">{{ formatStatus(review.status) }}</span>
        </div>
      </div>

      <!-- Texte de la critique -->
      <p class="review-text">{{ review.reviewText || 'Aucun texte fourni.' }}</p>

      <!-- Section commentaires placeholder (Dev 2 s'en occupera) -->
      <div class="comments-section">
        <h3>Commentaires ({{ review.commentsCount || 0 }})</h3>
        <p><i>La section commentaires sera branchée par Dev 2.</i></p>
      </div>
    </ion-content>

    <!-- État de chargement -->
    <ion-content class="ion-padding" v-else>
      <div class="ion-text-center">
        <ion-spinner></ion-spinner>
        <p>Chargement de la review...</p>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButtons,
  IonBackButton,
  IonButton,
  IonIcon,
  IonBadge,
  IonSpinner,
  alertController,
} from '@ionic/vue';
import { trash, createOutline } from 'ionicons/icons';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../services/firebaseConfig';
import { deleteReview } from '../services/reviewService';
import { useAuth } from '../composables/useAuth';
import type { Review, MediaType } from '../types/models';

const route = useRoute();
const router = useRouter();
const { user } = useAuth();

const review = ref<Review | null>(null);

onMounted(async () => {
  const reviewId = route.params.id as string;
  if (!reviewId) return;

  try {
    const docRef = doc(db, 'reviews', reviewId);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      review.value = { id: docSnap.id, ...docSnap.data() } as Review;
    } else {
      console.error('Review introuvable dans Firestore');
    }
  } catch (error) {
    console.error('Erreur chargement review:', error);
  }
});

const goToEdit = () => {
  router.push(`/tabs/create?edit=${review.value?.id}`);
};

const confirmDelete = async () => {
  if (!review.value) return;

  const alert = await alertController.create({
    header: 'Supprimer la review',
    message: 'Voulez-vous vraiment supprimer cette review ? Cette action est irréversible.',
    buttons: [
      { text: 'Annuler', role: 'cancel' },
      {
        text: 'Supprimer',
        role: 'destructive',
        handler: async () => {
          try {
            await deleteReview(review.value!.id);
            router.replace('/tabs/home');
          } catch (err) {
            console.error('Erreur suppression:', err);
          }
        },
      },
    ],
  });
  await alert.present();
};

// --- Helpers d'affichage ---
const formatMediaType = (type: MediaType) => {
  const map: Record<MediaType, string> = {
    movie: 'Film',
    game: 'Jeu',
    music: 'Musique',
    book: 'Livre',
  };
  return map[type] || type;
};

const getCategoryColor = (type: MediaType) => {
  const map: Record<MediaType, string> = {
    movie: 'danger',
    game: 'success',
    music: 'warning',
    book: 'tertiary',
  };
  return map[type] || 'medium';
};

const formatStatus = (status: string) => {
  const map: Record<string, string> = {
    completed: 'Terminé',
    in_progress: 'En cours',
    todo: 'À faire',
    dropped: 'Abandonné',
  };
  return map[status] || status;
};

const formatDate = (timestamp: any) => {
  if (!timestamp) return 'Date inconnue';
  const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
  return date.toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
};
</script>

<style scoped>
.photo-gallery {
  display: flex;
  gap: 0.5rem;
  overflow-x: auto;
  margin-bottom: 1rem;
  padding-bottom: 0.5rem;
}
.photo-gallery img {
  height: 200px;
  border-radius: 8px;
  object-fit: cover;
}
.review-header h1 {
  margin: 0.5rem 0;
  font-size: 1.5rem;
  font-weight: bold;
}
.review-header h2 {
  margin: 0;
  font-size: 1.1rem;
  color: var(--ion-color-medium);
  font-weight: normal;
}
.author-info {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-top: 1rem;
  font-size: 0.9rem;
}
.author-info .avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
}
.author-name {
  font-weight: bold;
}
.date {
  color: var(--ion-color-medium);
  font-size: 0.8rem;
}
.review-stats {
  display: flex;
  gap: 1rem;
  background: var(--ion-color-light);
  padding: 1rem;
  border-radius: 8px;
}
.stat-item {
  display: flex;
  flex-direction: column;
  flex: 1;
}
.stat-item .label {
  font-size: 0.8rem;
  color: var(--ion-color-medium);
  text-transform: uppercase;
}
.stat-item .value {
  font-weight: bold;
  font-size: 1.1rem;
}
.stat-item .value.rating {
  color: var(--ion-color-warning);
  font-size: 1.3rem;
}
.review-text {
  line-height: 1.6;
  white-space: pre-wrap;
}
.comments-section {
  margin-top: 2rem;
  border-top: 1px solid var(--ion-color-light);
  padding-top: 1rem;
}
</style>
