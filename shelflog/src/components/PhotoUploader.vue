<template>
  <div class="photo-uploader">
    <div class="photos-grid">
      <!-- Miniatures des photos ajoutées -->
      <div v-for="(photo, index) in modelValue" :key="index" class="photo-item">
        <img :src="photo" alt="Preview" />
        <button type="button" class="remove-btn" @click="removePhoto(index)">
          <ion-icon :icon="closeCircle"></ion-icon>
        </button>
      </div>

      <!-- Bouton d'ajout (si moins de 4 photos) -->
      <div v-if="modelValue.length < 4" class="add-photo-btn" @click="triggerFileInput">
        <ion-icon :icon="cameraOutline"></ion-icon>
        <span>Ajouter</span>
      </div>
    </div>

    <!-- Input caché -->
    <input
      type="file"
      ref="fileInput"
      accept="image/*"
      multiple
      class="hidden-input"
      @change="handleFileSelect"
    />

    <!-- Barre de chargement -->
    <div v-if="isProcessing" class="loading-overlay">
      <ion-spinner name="crescent"></ion-spinner>
      <span>Compression en cours...</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { IonIcon, IonSpinner, toastController } from '@ionic/vue';
import { closeCircle, cameraOutline } from 'ionicons/icons';
import imageCompression from 'browser-image-compression';

// On utilise v-model pour lier les photos au parent (CreateReviewPage)
const props = defineProps<{
  modelValue: string[];
}>();

const emit = defineEmits(['update:modelValue']);

const fileInput = ref<HTMLInputElement | null>(null);
const isProcessing = ref(false);

const triggerFileInput = () => {
  fileInput.value?.click();
};

const handleFileSelect = async (event: Event) => {
  const target = event.target as HTMLInputElement;
  if (!target.files || target.files.length === 0) return;

  const files = Array.from(target.files);

  // Vérifier la limite de 4 photos
  if (props.modelValue.length + files.length > 4) {
    showToast("Maximum 4 photos autorisées.");
    return;
  }

  isProcessing.value = true;
  const newPhotos: string[] = [...props.modelValue];

  try {
    for (const file of files) {
      // 1. Compression
      const options = {
        maxSizeMB: 0.1,
        maxWidthOrHeight: 800,
        useWebWorker: true,
        fileType: 'image/jpeg'
      };
      const compressedFile = await imageCompression(file, options);

      // 2. Conversion en Base64
      const base64String = await imageCompression.getDataUrlFromFile(compressedFile);
      newPhotos.push(base64String);
    }

    emit('update:modelValue', newPhotos);
  } catch (error) {
    console.error("Erreur de compression", error);
    showToast("Erreur lors du traitement de l'image.");
  } finally {
    isProcessing.value = false;
    // Réinitialiser l'input pour pouvoir re-sélectionner le même fichier
    if (fileInput.value) fileInput.value.value = '';
  }
};

const removePhoto = (index: number) => {
  const newPhotos = [...props.modelValue];
  newPhotos.splice(index, 1);
  emit('update:modelValue', newPhotos);
};

const showToast = async (message: string) => {
  const toast = await toastController.create({
    message,
    duration: 2000,
    color: 'warning',
    position: 'bottom'
  });
  await toast.present();
};
</script>

<style scoped>
.photo-uploader {
  margin: 1rem 0;
}
.photos-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0.5rem;
}
.photo-item {
  position: relative;
  aspect-ratio: 1;
  border-radius: 8px;
  overflow: hidden;
}
.photo-item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.remove-btn {
  position: absolute;
  top: 4px;
  right: 4px;
  background: rgba(0,0,0,0.5);
  border-radius: 50%;
  color: white;
  font-size: 1.5rem;
  display: flex;
  padding: 0;
  border: none;
}
.add-photo-btn {
  aspect-ratio: 1;
  border: 2px dashed var(--ion-color-medium);
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: var(--ion-color-medium);
  cursor: pointer;
}
.add-photo-btn ion-icon {
  font-size: 2rem;
}
.hidden-input {
  display: none;
}
.loading-overlay {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  margin-top: 1rem;
  color: var(--ion-color-primary);
}
</style>
