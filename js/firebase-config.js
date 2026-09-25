// ============================================
// 🔥 FIREBASE CONFIG — Feranmi Smart Learning Platform
// ============================================

var firebaseConfig = {
  apiKey: "AIzaSyCiPnM3ECTqyQkJ3Nw-43s2MmS--IDadwo",
  authDomain: "smart-learnin-platform.firebaseapp.com",
  projectId: "smart-learnin-platform",
  storageBucket: "smart-learnin-platform.firebasestorage.app",
  messagingSenderId: "606010691130",
  appId: "1:606010691130:web:6266a5dfcfa3334850a4fdc3"
};

// ============================================
// 🔑 ADMIN CONFIG
// First admin email — auto-assigned admin role
// This admin can create more admins from dashboard
// ============================================
var FIRST_ADMIN_EMAIL = "feranmiadmin@gmail.com";

// ============================================
// 📷 CLOUDINARY CONFIG (for avatar uploads)
// ============================================
var CLOUDINARY_CLOUD_NAME = "dinypexvn";
var CLOUDINARY_UPLOAD_PRESET = "smart-learning";

// ============================================
// ⛔ DO NOT EDIT BELOW
// ============================================
firebase.initializeApp(firebaseConfig);
var auth = firebase.auth();
var db = firebase.firestore();
var storage = null;
try { storage = firebase.storage(); } catch(e) {}

try {
  db.settings({ cacheSizeBytes: firebase.firestore.CACHE_SIZE_UNLIMITED, merge: true });
} catch(e) {}

console.log('🔥 Firebase initialized — Feranmi Smart Learning Platform');
