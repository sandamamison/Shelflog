import { ref } from 'vue';
import {
onAuthStateChanged,
signInWithEmailAndPassword,
createUserWithEmailAndPassword,
signOut,
type User as FirebaseUser
} from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '../services/firebaseConfig';
import type { UserProfile } from '../types/models'; // Assure-toi d'avoir fait l'étape 3 !

// État global (partagé dans toute l'app)
const user = ref<FirebaseUser | null>(null);
const userProfile = ref<UserProfile | null>(null);
  const isLoading = ref(true);

  // Écouteur Firebase (se lance une seule fois au démarrage)
  onAuthStateChanged(auth, (firebaseUser) => {
  user.value = firebaseUser;
  isLoading.value = false;
  // Note : on pourrait récupérer le profil Firestore ici,
  // mais on le fera plus tard pour l'instant on gère l'auth de base.
  });

  export function useAuth() {

  const login = async (email: string, password: string) => {
  try {
  await signInWithEmailAndPassword(auth, email, password);
  } catch (error: any) {
  throw new Error(traduireErreurFirebase(error.code));
  }
  };

    const register = async (email: string, password: string, displayName: string) => {
      try {
        // 1. Créer le compte dans Firebase Auth
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const newUser = userCredential.user;

        // 2. Créer le document dans Firestore (collection "users")
        const profileData: UserProfile = {
          uid: newUser.uid,
          displayName: displayName,
          email: email,
          avatarUrl: '',
          bio: '',
          createdAt: serverTimestamp() as any
        };

        await setDoc(doc(db, 'users', newUser.uid), profileData);

      } catch (error: any) {
        // 🔍 AJOUT IMPORTANT : Affiche l'erreur technique exacte dans la console F12 !
        console.error("Erreur détaillée de l'inscription :", error);

        throw new Error(traduireErreurFirebase(error.code) + " (Détails dans la console)");
      }
    };

  const logout = async () => {
  await signOut(auth);
  };

  return {
  user,
  userProfile,
  isLoading,
  login,
  register,
  logout
  };
  }

  // Petite fonction utilitaire pour traduire les erreurs Firebase en français
  function traduireErreurFirebase(code: string): string {
  switch (code) {
  case 'auth/invalid-email': return 'L\'adresse email est invalide.';
  case 'auth/user-not-found': return 'Aucun compte trouvé avec cet email.';
  case 'auth/wrong-password': return 'Mot de passe incorrect.';
  case 'auth/email-already-in-use': return 'Cet email est déjà utilisé.';
  case 'auth/weak-password': return 'Le mot de passe doit contenir au moins 6 caractères.';
  default: return 'Une erreur est survenue lors de l\'authentification.';
  }
  }
