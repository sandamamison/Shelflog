<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>Créer une review</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content :fullscreen="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">Créer une review</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="create-content">
        <p>Page de création de review - À implémenter par Dev 1</p>
        <p>Cette page permettra aux utilisateurs de créer des reviews avec upload de photos.</p>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent } from '@ionic/vue';
</script>

<style scoped>
.create-content {
  padding: 16px;
  text-align: center;
  color: var(--ion-color-medium);
}
</style>
