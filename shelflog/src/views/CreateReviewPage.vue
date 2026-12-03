<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>{{ editId ? 'Modifier la Review' : 'Nouvelle Review' }}</ion-title>
        <ion-buttons slot="end">
          <ion-button @click="submitReview" :disabled="!isFormValid || isSubmitting">
            <ion-spinner v-if="isSubmitting" name="crescent" slot="start"></ion-spinner>
            {{ editId ? 'Enregistrer' : 'Publier' }}
          </ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <!-- 1. Catégorie -->
      <ion-segment v-model="form.mediaType" class="ion-margin-bottom">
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
          <ion-input
            v-model="form.title"
            label="Titre *"
            label-placement="stacked"
            placeholder="Ex: Inception"
            required
          ></ion-input>
        </ion-item>
        <ion-item>
          <ion-input
            v-model="form.creator"
            label="Créateur / Artiste (optionnel)"
            label-placement="stacked"
            placeholder="Ex: Christopher Nolan"
          ></ion-input>
        </ion-item>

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
import { reactive, ref, computed, onMounted } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import {
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonButton,
  IonSegment, IonSegmentButton, IonList, IonItem, IonInput, IonSelect,
  IonSelectOption, IonRange, IonIcon, IonTextarea, IonSpinner, toastController,
} from '@ionic/vue';
import { star, starOutline } from 'ionicons/icons';
import { doc, getDoc } from 'firebase/firestore';
import PhotoUploader from '../components/PhotoUploader.vue';
import { createReview, updateReview } from '../services/reviewService';
import { useAuth } from '../composables/useAuth';
import { db } from '../services/firebaseConfig';
import type { CreateReviewInput, MediaType, ReviewStatus } from '../types/models';

const router = useRouter();
const route = useRoute();
const { user } = useAuth();

const isSubmitting = ref(false);
const editId = ref<string | null>(null);

// État du formulaire
const form = reactive<CreateReviewInput>({
  mediaType: 'movie' as MediaType,
  title: '',
  creator: '',
  status: 'completed' as ReviewStatus,
  rating: 5,
  reviewText: '',
  photoUrls: [],
});

const isFormValid = computed(() => form.title.trim().length > 0);

// 👇 Charge les données si on est en mode édition (?edit=ID dans l'URL)
onMounted(async () => {
  const id = route.query.edit as string | undefined;
  if (!id) return;

  editId.value = id;
  try {
    const snap = await getDoc(doc(db, 'reviews', id));
    if (snap.exists()) {
      const data = snap.data();
      form.mediaType = data.mediaType;
      form.title = data.title || '';
      form.creator = data.creator || '';
      form.status = data.status || 'completed';
      form.rating = data.rating ?? 5;
      form.reviewText = data.reviewText || '';
      form.photoUrls = data.photoUrls || [];
    } else {
      console.error('Review introuvable pour édition');
    }
  } catch (err) {
    console.error('Erreur chargement review édition:', err);
  }
});

const submitReview = async () => {
  if (!isFormValid.value || !user.value) return;

  isSubmitting.value = true;
  try {
    if (editId.value) {
      // ✏️ Mode édition
      await updateReview(editId.value, form);
      showToast('Review modifiée avec succès !', 'success');
      router.replace(`/tabs/review/${editId.value}`);
    } else {
      // ✨ Mode création
      const newId = await createReview(
        user.value.uid,
        user.value.displayName || 'Anonyme',
        '',
        form
      );
      showToast('Review publiée avec succès !', 'success');
      router.replace(`/tabs/review/${newId}`);
    }
  } catch (error: any) {
    showToast(error.message || 'Erreur lors de la publication.', 'danger');
  } finally {
    isSubmitting.value = false;
  }
};

const showToast = async (message: string, color: string) => {
  const toast = await toastController.create({
    message,
    duration: 2000,
    color,
    position: 'bottom',
  });
  await toast.present();
};
</script>

<style scoped>
.rating-container {
  background: var(--ion-color-light);
  padding: 1rem;
  border-radius: 8px;
}
</style>
