/* =========================================================
   VELAURA - Modern Firebase Google Login Modülü (firebase-auth.js)
   Firebase Modular SDK (v11) kullanır (ES Modules).
   ========================================================= */

import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js";
import { firebaseConfig } from "./firebase-config.js";

// 1. Firebase uygulamasına ve Authentication servisine bağlan
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

// 2. Google ile Giriş (Butona tıklanınca çalışır)
window.loginWithGoogle = async function () {
  const msgEl = document.getElementById("auth-message");
  try {
    const result = await signInWithPopup(auth, provider);
    const gUser = result.user;

    // Diğer sayfaların (index, cart, navbar) okuyabilmesi için localStorage'a kaydet
    localStorage.setItem("velaura_current_user", JSON.stringify({
      name: gUser.displayName || gUser.email,
      email: gUser.email,
      photoURL: gUser.photoURL || "",
      provider: "google"
    }));

    if (msgEl) {
      msgEl.className = "form-msg success";
      msgEl.textContent = `Welcome, ${gUser.displayName || gUser.email}! Redirecting...`;
    }

    setTimeout(() => {
      window.location.href = "index.html";
    }, 800);
  } catch (error) {
    console.error("Google Login Hatası:", error);
    if (msgEl) {
      msgEl.className = "form-msg error";
      msgEl.textContent = "Google Login failed: " + (error.code || error.message);
    }
  }
};

// 3. Firebase oturumundan çıkış yap
window.firebaseSignOut = async function () {
  await signOut(auth);
};

// 4. Sayfa yenilendiğinde Google oturum durumunu otomatik senkronize et
onAuthStateChanged(auth, (gUser) => {
  if (gUser) {
    localStorage.setItem("velaura_current_user", JSON.stringify({
      name: gUser.displayName || gUser.email,
      email: gUser.email,
      photoURL: gUser.photoURL || "",
      provider: "google"
    }));
  }
});
