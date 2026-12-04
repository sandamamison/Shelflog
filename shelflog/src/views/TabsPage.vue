<template>
  <ion-page>
    <ion-tabs>
      <ion-router-outlet></ion-router-outlet>

      <ion-tab-bar slot="bottom">
        <ion-tab-button tab="home" href="/tabs/home">
          <ion-icon :icon="homeOutline" />
          <ion-label>Accueil</ion-label>
        </ion-tab-button>

        <ion-tab-button tab="create" href="/tabs/create">
          <ion-icon :icon="addCircleOutline" />
          <ion-label>Créer</ion-label>
        </ion-tab-button>

        <ion-tab-button tab="notifications" href="/tabs/notifications">
          <ion-icon :icon="notificationsOutline" />
          <ion-label>Notifs</ion-label>
        </ion-tab-button>

        <ion-tab-button tab="profile" :href="profileHref">
          <ion-icon :icon="personOutline" />
          <ion-label>Profil</ion-label>
        </ion-tab-button>
      </ion-tab-bar>
    </ion-tabs>
  </ion-page>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import {
  IonPage, IonTabs, IonRouterOutlet, IonTabBar, IonTabButton,
  IonIcon, IonLabel,
} from '@ionic/vue';
import {
  homeOutline, addCircleOutline, notificationsOutline, personOutline,
} from 'ionicons/icons';
import { useAuth } from '../composables/useAuth';

const { user } = useAuth();

// 👇 Le href pointe maintenant vers l'UID de l'utilisateur connecté
const profileHref = computed(() => {
  return user.value ? `/tabs/profile/${user.value.uid}` : '/login';
});
</script>
