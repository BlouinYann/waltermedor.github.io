// firebase-init.js
// Initialisation partagée de Firebase (Auth + Firestore).
//
// ⚠️ Ce fichier DOIT rester à la racine du site (à côté de admin.html et style.css).
// Il est importé par :
//   - login.html / admin.html  -> './firebase-init.js'
//   - dates/index.html         -> '../firebase-init.js'
// S'il manque sur le serveur (404), la page Dates reste bloquée sur « Chargement… »
// et l'admin ne fonctionne plus.
//
// Sécurité :
// La config ci-dessous (apiKey comprise) n'est PAS un secret. Elle identifie
// seulement le projet et est forcément visible dans le navigateur.
// Il ne faut ni la cacher ni la mettre dans le .gitignore.
// La protection vient de :
//   1. Firestore > Règles : lecture publique limitée aux concerts publiés,
//      écriture réservée à l'UID admin.
//   2. Authentication > Paramètres > Actions de l'utilisateur :
//      désactiver la création de comptes (seul le compte admin existe).
//   3. (Optionnel) Google Cloud > Identifiants : restreindre la clé
//      aux domaines waltermedor.fr et waltermedor.firebaseapp.com.

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.2/firebase-app.js";
import {
  getAuth,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.13.2/firebase-auth.js";
import {
  getFirestore,
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  orderBy,
  where
} from "https://www.gstatic.com/firebasejs/10.13.2/firebase-firestore.js";

// Configuration publique du projet Firebase « waltermedor »
const firebaseConfig = {
  apiKey: "AIzaSyDizGiKyzrAnQeNSTIsfhiNFzNosr1Pi5Q",
  authDomain: "waltermedor.firebaseapp.com",
  projectId: "waltermedor",
  storageBucket: "waltermedor.firebasestorage.app",
  messagingSenderId: "570883696304",
  appId: "1:570883696304:web:d90d9007608935d4037d75"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

export {
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  orderBy,
  where
};
