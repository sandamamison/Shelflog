<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>Profil</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content :fullscreen="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">Profil</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="profile-content">
        <p>Page de profil utilisateur - À implémenter par Dev 1</p>
        <p>Cette page affichera les informations de l'utilisateur et ses reviews.</p>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent } from '@ionic/vue';
</script>

<style scoped>
.profile-content {
  padding: 16px;
  text-align: center;
  color: var(--ion-color-medium);
}
</style>
