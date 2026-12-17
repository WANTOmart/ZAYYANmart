
import { initializeApp, getApps, getApp }
from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";

import { getAuth }
from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";

import { getFirestore }
from "https://www.gstatic.com/firebasejs/12.7.0/firebase-firestore.js";

// GANTI DENGAN KONFIGURASI PROYEK FIREBASE ZAYYANmart
const firebaseConfig = {
  apiKey: "ISI_API_KEY",
  authDomain: "ISI_AUTH_DOMAIN",
  projectId: "ISI_PROJECT_ID",
  storageBucket: "ISI_STORAGE_BUCKET",
  messagingSenderId: "ISI_MESSAGING_SENDER_ID",
  appId: "ISI_APP_ID"
};

const app = getApps().length
  ? getApp()
  : initializeApp(firebaseConfig);

const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };
