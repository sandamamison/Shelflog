<template>
  <ion-page>
    <ion-tabs>
      <ion-router-outlet></ion-router-outlet>
      <ion-tab-bar slot="bottom">
        <!-- Dev 2: Home -->
        <ion-tab-button tab="home" href="/tabs/home">
          <ion-icon aria-hidden="true" :icon="homeOutline" />
          <ion-label>Accueil</ion-label>
        </ion-tab-button>

        <!-- Dev 1: Create Review -->
        <ion-tab-button tab="create" href="/tabs/create">
          <ion-icon aria-hidden="true" :icon="addCircleOutline" />
          <ion-label>Créer</ion-label>
        </ion-tab-button>

        <!-- Dev 1: Profile -->
        <ion-tab-button tab="profile" href="/tabs/profile">
          <ion-icon aria-hidden="true" :icon="personOutline" />
          <ion-label>Profil</ion-label>
        </ion-tab-button>

        <!-- Dev 2: Notifications -->
        <ion-tab-button tab="notifications" href="/tabs/notifications">
          <ion-icon aria-hidden="true" :icon="notificationsOutline" />
          <ion-label>Notifs</ion-label>
        </ion-tab-button>
      </ion-tab-bar>
    </ion-tabs>
  </ion-page>
</template>

<script setup lang="ts">
import { IonTabBar, IonTabButton, IonTabs, IonLabel, IonIcon, IonPage, IonRouterOutlet } from '@ionic/vue';
import { homeOutline, addCircleOutline, personOutline, notificationsOutline } from 'ionicons/icons';
</script>
