<template>
  <div class="comment-section">
    <div class="comments-header">
      <h3>Commentaires ({{ comments.length }})</h3>
    </div>

    <div class="comment-form">
      <ion-textarea
        v-model="newComment"
        placeholder="Écrire un commentaire..."
        :auto-grow="true"
        :rows="2"
      />
      <ion-button @click="submitComment" :disabled="!newComment.trim() || submitting">
        Envoyer
      </ion-button>
    </div>

    <div class="comments-list" v-if="comments.length > 0">
      <div
        v-for="comment in sortedComments"
        :key="comment.id"
        class="comment-item"
      >
        <div class="comment-header">
          <span class="username">{{ comment.username }}</span>
          <span class="date">{{ formatDate(comment.createdAt) }}</span>
        </div>
        <p class="comment-content">{{ comment.content }}</p>
        <button
          v-if="currentUserId === comment.userId"
          class="delete-btn"
          @click="deleteComment(comment.id)"
        >
          Supprimer
        </button>
      </div>
    </div>

    <div v-else class="no-comments">
      <p>Aucun commentaire pour le moment</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { IonTextarea, IonButton } from '@ionic/vue';
import { Comment } from '../services/socialService';

interface Props {
  reviewId: string;
  comments: Comment[];
  currentUserId?: string;
}

const props = defineProps<Props>();
const emit = defineEmits(['add-comment', 'delete-comment']);

const newComment = ref('');
const submitting = ref(false);

const sortedComments = computed(() => {
  return [...props.comments].sort((a, b) =>
    b.createdAt.getTime() - a.createdAt.getTime()
  );
});

const submitComment = async () => {
  if (!newComment.value.trim() || submitting.value) return;

  submitting.value = true;
  try {
    emit('add-comment', newComment.value.trim());
    newComment.value = '';
  } finally {
    submitting.value = false;
  }
};

const deleteComment = (commentId: string) => {
  emit('delete-comment', commentId);
};

const formatDate = (date: Date) => {
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);

  if (minutes < 1) return 'À l\'instant';
  if (minutes < 60) return `Il y a ${minutes} min`;
  if (hours < 24) return `Il y a ${hours} h`;
  if (days < 7) return `Il y a ${days} j`;
  return date.toLocaleDateString('fr-FR');
};
</script>

<style scoped>
.comment-section {
  padding: 16px;
}

.comments-header {
  margin-bottom: 16px;
}

.comments-header h3 {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
}

.comment-form {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 24px;
}

.comment-form ion-textarea {
  --background: var(--ion-color-light);
  --border-radius: 12px;
  --padding: 12px;
}

.comment-form ion-button {
  align-self: flex-end;
}

.comments-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.comment-item {
  padding: 12px;
  background: var(--ion-color-light);
  border-radius: 12px;
}

.comment-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.username {
  font-weight: 600;
  color: var(--ion-color-dark);
}

.date {
  font-size: 12px;
  color: var(--ion-color-medium);
}

.comment-content {
  margin: 0;
  color: var(--ion-color-dark);
  line-height: 1.5;
}

.delete-btn {
  margin-top: 8px;
  background: none;
  border: none;
  color: var(--ion-color-danger);
  font-size: 12px;
  cursor: pointer;
  padding: 0;
}

.no-comments {
  text-align: center;
  padding: 24px;
  color: var(--ion-color-medium);
}

.no-comments p {
  margin: 0;
}
</style>
