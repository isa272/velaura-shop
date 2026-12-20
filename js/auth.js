/* =========================================================
   VELAURA - Kullanıcı Hesap Sistemi (auth.js)
   Normal Kayıt & Giriş (localStorage) + Ortak Oturum Yönetimi.
   Google ile Giriş kısmı js/firebase-auth.js (ES Module) içindedir.
   ========================================================= */

// Aktif giriş yapmış kullanıcıyı döndürür (yoksa null)
function getCurrentUser() {
  const data = localStorage.getItem("velaura_current_user");
  return data ? JSON.parse(data) : null;
}

// Aktif kullanıcıyı kaydet
function setCurrentUser(userObj) {
  localStorage.setItem("velaura_current_user", JSON.stringify(userObj));
}

// Çıkış yap (hem localStorage hem Firebase oturumunu kapatır)
async function logoutUser() {
  localStorage.removeItem("velaura_current_user");
  if (typeof window.firebaseSignOut === "function") {
    try {
      await window.firebaseSignOut();
    } catch (err) {
      console.warn("Firebase çıkış hatası:", err);
    }
  }
  showToast("You have been logged out.");
  setTimeout(() => {
    window.location.href = "index.html";
  }, 600);
}

// --- NORMAL KAYIT (REGISTER) ---
function registerLocalUser(name, email, password) {
  const users = JSON.parse(localStorage.getItem("velaura_users") || "[]");

  const exists = users.find(u => u.email.toLowerCase() === email.toLowerCase());
  if (exists) {
    return { ok: false, message: "This email is already registered." };
  }

  const newUser = {
    name: name.trim(),
    email: email.trim().toLowerCase(),
    password: password,
    provider: "local"
  };

  users.push(newUser);
  localStorage.setItem("velaura_users", JSON.stringify(users));
  setCurrentUser({ name: newUser.name, email: newUser.email, provider: "local" });

  return { ok: true, message: "Account created! Redirecting..." };
}

// --- NORMAL GİRİŞ (LOGIN) ---
function loginLocalUser(email, password) {
  const users = JSON.parse(localStorage.getItem("velaura_users") || "[]");
  const found = users.find(
    u => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password
  );

  if (!found) {
    return { ok: false, message: "Invalid email or password." };
  }

  setCurrentUser({ name: found.name, email: found.email, provider: "local" });
  return { ok: true, message: "Login successful! Redirecting..." };
}
