<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>Nouvelle Review</ion-title>
        <ion-buttons slot="end">
          <ion-button @click="submitReview" :disabled="!isFormValid || isSubmitting">
            <ion-spinner v-if="isSubmitting" name="crescent" slot="start"></ion-spinner>
            Publier
          </ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <!-- 1. Catégorie -->
      <ion-segment v-model="form.mediaType" @ionChange="resetForm" class="ion-margin-bottom">
        <ion-segment-button value="movie">Film</ion-segment-button>
        <ion-segment-button value="game">Jeu</ion-segment-button>
        <ion-segment-button value="music">Musique</ion-segment-button>
        <ion-segment-button value="book">Livre</ion-segment-button>
      </ion-segment>

      <!-- 2. Photos -->
      <PhotoUploader v-model="form.photoUrls" />

      <!-- 3. Informations principales -->
      <ion-list class="ion-margin-top">
        <ion-item>
          <ion-input v-model="form.title" label="Titre *" label-placement="stacked" placeholder="Ex: Inception" required></ion-input>
        </ion-item>
        <ion-item>
          <ion-input v-model="form.creator" label="Créateur / Artiste (optionnel)" label-placement="stacked" placeholder="Ex: Christopher Nolan"></ion-input>
        </ion-item>

        <!-- Statut -->
        <ion-item>
          <ion-select v-model="form.status" label="Statut" label-placement="stacked">
            <ion-select-option value="completed">Terminé</ion-select-option>
            <ion-select-option value="in_progress">En cours</ion-select-option>
            <ion-select-option value="todo">À faire</ion-select-option>
            <ion-select-option value="dropped">Abandonné</ion-select-option>
          </ion-select>
        </ion-item>
      </ion-list>

      <!-- 4. Note -->
      <div class="rating-container ion-margin-vertical">
        <ion-label>Note : <strong>{{ form.rating }} / 10</strong></ion-label>
        <ion-range v-model="form.rating" :min="0" :max="10" :step="0.5" color="warning">
          <ion-icon slot="start" :icon="starOutline"></ion-icon>
          <ion-icon slot="end" :icon="star"></ion-icon>
        </ion-range>
      </div>

      <!-- 5. Texte de la review -->
      <ion-textarea
        v-model="form.reviewText"
        label="Votre critique"
        label-placement="stacked"
        placeholder="Qu'avez-vous pensé de cette œuvre ?"
        :rows="6"
        auto-grow
      ></ion-textarea>

    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { reactive, ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import {
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonButton,
  IonSegment, IonSegmentButton, IonList, IonItem, IonInput, IonSelect,
  IonSelectOption, IonRange, IonIcon, IonTextarea, IonSpinner, toastController
} from '@ionic/vue';
import { star, starOutline } from 'ionicons/icons';
import PhotoUploader from '../components/PhotoUploader.vue';
import { createReview } from '../services/reviewService';
import { useAuth } from '../composables/useAuth';
import type { CreateReviewInput, MediaType, ReviewStatus } from '../types/models';

const router = useRouter();
const { user } = useAuth();

const isSubmitting = ref(false);

// État du formulaire
const form = reactive<CreateReviewInput>({
  mediaType: 'movie' as MediaType,
  title: '',
  creator: '',
  status: 'completed' as ReviewStatus,
  rating: 5,
  reviewText: '',
  photoUrls: []
});

// Validation simple
const isFormValid = computed(() => {
  return form.title.trim().length > 0;
});

const resetForm = () => {
  // (Optionnel) Réinitialiser certains champs si on change de catégorie
};

const submitReview = async () => {
  if (!isFormValid.value || !user.value) return;

  isSubmitting.value = true;
  try {
    // On a besoin du pseudo de l'utilisateur (on le récupère depuis Auth ou Firestore)
    // Pour l'instant on utilise l'email comme fallback si pas de displayName
    const authorName = user.value.displayName || user.value.email?.split('@')[0] || 'Anonyme';

    // Note : L'avatar sera géré plus tard, on met une chaîne vide pour l'instant
    const authorAvatar = '';

    await createReview(
      user.value.uid,
      authorName,
      authorAvatar,
      form
    );

    // Succès
    const toast = await toastController.create({
      message: 'Review publiée avec succès !',
      duration: 2000,
      color: 'success',
      position: 'bottom'
    });
    await toast.present();

    // Redirection vers le fil d'accueil
    router.replace('/tabs/home');

  } catch (error: any) {
    const toast = await toastController.create({
      message: error.message || 'Erreur lors de la publication.',
      duration: 3000,
      color: 'danger',
      position: 'bottom'
    });
    await toast.present();
  } finally {
    isSubmitting.value = false;
  }
};
</script>

<style scoped>
.rating-container {
  background: var(--ion-color-light);
  padding: 1rem;
  border-radius: 8px;
}
</style>
