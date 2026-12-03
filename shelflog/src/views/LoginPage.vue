<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>Connexion</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content :fullscreen="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">Connexion</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="login-content">
        <p>Page de connexion - À implémenter par Dev 1</p>
        <p>Cette page permettra aux utilisateurs de se connecter avec Firebase Auth.</p>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent } from '@ionic/vue';
</script>

<style scoped>
.login-content {
  padding: 16px;
  text-align: center;
  color: var(--ion-color-medium);
}
</style>
