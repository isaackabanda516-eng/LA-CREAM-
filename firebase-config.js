export const firebaseConfig = {
  apiKey: "PASTE_FIREBASE_WEB_API_KEY",
  authDomain: "PASTE_PROJECT_ID.firebaseapp.com",
  projectId: "PASTE_PROJECT_ID",
  storageBucket: "PASTE_STORAGE_BUCKET",
  appId: "PASTE_FIREBASE_APP_ID",
};

export const adminUid = "PASTE_OWNER_AUTH_UID";

export const isFirebaseConfigured = Object.values(firebaseConfig).every(
  (value) => value && !value.startsWith("PASTE_"),
) && !adminUid.startsWith("PASTE_");
