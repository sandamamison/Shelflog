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
          <!-- Badge à brancher à l'étape useNotifications (Dev 2) -->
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

// ⚠️ Provisoire : on ne connaît pas encore l'uid ici (useAuth pas prêt).
// À l'étape 5, on remplacera par `useAuth().user.value?.uid`.
// En attendant, on pointe vers la route sans uid → ProfilePage gérera le cas "mon profil".
const profileHref = computed(() => '/tabs/profile/me');
</script>
