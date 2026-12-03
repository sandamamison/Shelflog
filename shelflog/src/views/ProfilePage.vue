<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>Profil</ion-title>
        <ion-buttons slot="end" v-if="isOwnProfile">
          <ion-button color="danger" @click="handleLogout">
            <ion-icon slot="icon-only" :icon="logOutOutline"></ion-icon>
          </ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding" v-if="profile">
      <!-- En-tête du profil -->
      <div class="profile-header">
        <img
          :src="profile.avatarUrl || 'https://ionicframework.com/docs/img/demos/avatar.svg'"
          class="profile-avatar"
        />
        <h2>{{ profile.displayName }}</h2>
        <p class="bio">{{ profile.bio || 'Aucune bio pour le moment.' }}</p>
      </div>

      <!-- Statistiques -->
      <div class="stats-grid ion-margin-vertical">
        <div class="stat-box">
          <h3>{{ userReviews.length }}</h3>
          <p>Reviews</p>
        </div>
        <div class="stat-box">
          <h3>{{ totalLikes }}</h3>
          <p>Likes reçus</p>
        </div>
      </div>

      <!-- Grille des reviews -->
      <h3 class="ion-margin-top">Ses Logs</h3>
      <div v-if="userReviews.length === 0" class="ion-text-center ion-padding">
        <p>Aucune review publiée.</p>
      </div>

      <div v-else class="reviews-grid">
        <div
          v-for="review in userReviews"
          :key="review.id"
          class="review-card"
          @click="goToDetail(review.id)"
        >
          <img
            v-if="review.photoUrls && review.photoUrls.length > 0"
            :src="review.photoUrls[0]"
            class="cover-img"
          />
          <div v-else class="no-img-placeholder">
            <ion-icon :icon="imageOutline"></ion-icon>
          </div>
          <div class="review-info">
            <h4>{{ review.title }}</h4>
            <p><ion-icon :icon="star" color="warning"></ion-icon> {{ review.rating }}/10</p>
          </div>
        </div>
      </div>
    </ion-content>

    <!-- Loading -->
    <ion-content v-else class="ion-padding">
      <div class="ion-text-center">
        <ion-spinner></ion-spinner>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import {
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent,
  IonButtons, IonButton, IonIcon, IonSpinner, alertController
} from '@ionic/vue';
import { logOutOutline, star, imageOutline } from 'ionicons/icons';
import { doc, getDoc, collection, query, where, getDocs } from 'firebase/firestore';
import { db } from '../services/firebaseConfig';
import { useAuth } from '../composables/useAuth';
import type { UserProfile, Review } from '../types/models';

const route = useRoute();
const router = useRouter();
const { user, logout } = useAuth();

const profile = ref<UserProfile | null>(null);
const userReviews = ref<Review[]>([]);
const loading = ref(true);

// Est-ce que c'est mon propre profil ?
const isOwnProfile = computed(() => {
  return user.value && route.params.uid === user.value.uid;
});

// Calcul du total de likes reçus
const totalLikes = computed(() => {
  return userReviews.value.reduce((sum, r) => sum + (r.likesCount || 0), 0);
});

onMounted(async () => {
  const uid = route.params.uid as string;
  if (!uid) return;

  try {
    // 1. Charger le profil utilisateur
    const userSnap = await getDoc(doc(db, 'users', uid));
    if (userSnap.exists()) {
      profile.value = userSnap.data() as UserProfile;
    }

    // 2. Charger ses reviews
    const q = query(collection(db, 'reviews'), where('authorId', '==', uid));
    const reviewsSnap = await getDocs(q);

    const reviewsData = reviewsSnap.docs.map(d => ({ id: d.id, ...d.data() })) as Review[];

    // ✅ CORRECTION : Tri sécurisé avec toMillis() pour éviter l'erreur TS
    userReviews.value = reviewsData.sort((a, b) => {
      const dateA = a.createdAt?.toMillis ? a.createdAt.toMillis() : 0;
      const dateB = b.createdAt?.toMillis ? b.createdAt.toMillis() : 0;
      return dateB - dateA;
    });

  } catch (error) {
    console.error("Erreur chargement profil:", error);
  } finally {
    loading.value = false;
  }
});

const goToDetail = (id: string) => {
  router.push(`/tabs/review/${id}`);
};

const handleLogout = async () => {
  const alert = await alertController.create({
    header: 'Déconnexion',
    message: 'Voulez-vous vraiment vous déconnecter ?',
    buttons: [
      { text: 'Annuler', role: 'cancel' },
      {
        text: 'Déconnexion',
        handler: async () => {
          await logout();
          router.replace('/login');
        }
      }
    ]
  });
  await alert.present();
};
</script>

<style scoped>
.profile-header {
  text-align: center;
  margin-top: 1rem;
}
.profile-avatar {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  object-fit: cover;
  margin-bottom: 0.5rem;
  box-shadow: 0 4px 8px rgba(0,0,0,0.1);
}
.profile-header h2 {
  margin: 0;
  font-size: 1.5rem;
}
.bio {
  color: var(--ion-color-medium);
  font-size: 0.9rem;
  margin-top: 0.2rem;
}
.stats-grid {
  display: flex;
  gap: 1rem;
}
.stat-box {
  flex: 1;
  background: var(--ion-color-light);
  padding: 1rem;
  border-radius: 8px;
  text-align: center;
}
.stat-box h3 {
  margin: 0;
  color: var(--ion-color-primary);
  font-size: 1.5rem;
}
.stat-box p {
  margin: 0;
  font-size: 0.8rem;
  color: var(--ion-color-medium);
}
.reviews-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
}
.review-card {
  background: var(--ion-color-light);
  border-radius: 8px;
  overflow: hidden;
  cursor: pointer;
}
.cover-img {
  width: 100%;
  height: 120px;
  object-fit: cover;
}
.no-img-placeholder {
  width: 100%;
  height: 120px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--ion-color-light); /* 👈 La variable qui existe */
  color: var(--ion-color-medium);
  font-size: 2rem;
}
.review-info {
  padding: 0.5rem;
}
.review-info h4 {
  margin: 0;
  font-size: 0.9rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.review-info p {
  margin: 0.2rem 0 0;
  font-size: 0.8rem;
  display: flex;
  align-items: center;
  gap: 0.2rem;
}
</style>
