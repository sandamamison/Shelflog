<template>
  <ion-page>
    <ion-header class="ion-no-border">
      <ion-toolbar color="primary">
        <ion-title class="ion-text-center">ShelfLog</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <div class="login-container">
        <!-- Switch Connexion / Inscription -->
        <ion-segment v-model="mode" @ionChange="resetForm">
          <ion-segment-button value="login">Connexion</ion-segment-button>
          <ion-segment-button value="register">Inscription</ion-segment-button>
        </ion-segment>

        <div class="form-container">
          <!-- Champ Pseudo (seulement à l'inscription) -->
          <ion-item v-if="mode === 'register'" fill="outline" class="ion-margin-bottom">
            <ion-label position="floating">Pseudo</ion-label>
            <ion-input v-model="displayName" type="text" placeholder="Ton pseudo"></ion-input>
          </ion-item>

          <!-- Champ Email -->
          <ion-item fill="outline" class="ion-margin-bottom">
            <ion-label position="floating">Email</ion-label>
            <ion-input v-model="email" type="email" placeholder="ton@email.com"></ion-input>
          </ion-item>

          <!-- Champ Mot de passe -->
          <ion-item fill="outline" class="ion-margin-bottom">
            <ion-label position="floating">Mot de passe</ion-label>
            <ion-input v-model="password" type="password" placeholder="••••••••"></ion-input>
          </ion-item>

          <!-- Bouton d'action -->
          <ion-button expand="block" class="ion-margin-top" @click="submit" :disabled="isSubmitting">
            <ion-spinner v-if="isSubmitting" name="crescent"></ion-spinner>
            <span v-else>{{ mode === 'login' ? 'Se connecter' : 'S\'inscrire' }}</span>
          </ion-button>
        </div>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import {
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent,
  IonSegment, IonSegmentButton, IonItem, IonLabel, IonInput,
  IonButton, IonSpinner, toastController
} from '@ionic/vue';
import { useAuth } from '../composables/useAuth';

const router = useRouter();
const { login, register } = useAuth();

const mode = ref<'login' | 'register'>('login');
const email = ref('');
const password = ref('');
const displayName = ref('');
const isSubmitting = ref(false);

const resetForm = () => {
  email.value = '';
  password.value = '';
  displayName.value = '';
};

const submit = async () => {
  if (!email.value || !password.value) return;
  if (mode.value === 'register' && !displayName.value) return;

  isSubmitting.value = true;
  try {
    if (mode.value === 'login') {
      await login(email.value, password.value);
    } else {
      await register(email.value, password.value, displayName.value);
    }
    // Si ça réussit, on va vers les tabs !
    router.replace('/tabs/home');
  } catch (error: any) {
    // Affichage de l'erreur
    const toast = await toastController.create({
      message: error.message,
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
.login-container {
  max-width: 400px;
  margin: 0 auto;
  padding-top: 2rem;
}
.form-container {
  margin-top: 2rem;
}
ion-item {
  --border-radius: 8px;
}
</style>
