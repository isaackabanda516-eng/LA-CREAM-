import { adminUid, firebaseConfig, isFirebaseConfigured } from "./firebase-config.js";

const setupNotice = document.querySelector("#setup-notice");
const loginForm = document.querySelector("#login-form");
const productForm = document.querySelector("#product-form");
const status = document.querySelector("#admin-status");
const signOutButton = document.querySelector("#sign-out");

function showStatus(message, isError = false) {
  status.textContent = message;
  status.classList.toggle("error", isError);
}

if (!isFirebaseConfigured) {
  setupNotice.hidden = false;
  loginForm.hidden = true;
} else {
  setupNotice.hidden = true;
  loginForm.hidden = false;
  const [
    { initializeApp },
    { getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut },
    { addDoc, collection, getFirestore, serverTimestamp },
    { getDownloadURL, getStorage, ref, uploadBytes },
  ] = await Promise.all([
    import("https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js"),
    import("https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js"),
    import("https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js"),
    import("https://www.gstatic.com/firebasejs/11.10.0/firebase-storage.js"),
  ]);
  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app);
  const db = getFirestore(app);
  const storage = getStorage(app);

  onAuthStateChanged(auth, async (user) => {
    if (!user) {
      productForm.hidden = true;
      loginForm.hidden = false;
      signOutButton.hidden = true;
      return;
    }
    if (user.uid !== adminUid) {
      productForm.hidden = true;
      loginForm.hidden = false;
      signOutButton.hidden = true;
      showStatus("This account is not permitted to manage products.", true);
      try {
        await signOut(auth);
      } catch (error) {
        showStatus(`Could not end unauthorized session: ${error.message}`, true);
      }
      return;
    }
    loginForm.hidden = true;
    productForm.hidden = false;
    signOutButton.hidden = false;
    showStatus(`Signed in as ${user.email}`);
  });

  loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = new FormData(loginForm);
    try {
      await signInWithEmailAndPassword(auth, form.get("email"), form.get("password"));
      showStatus("Signed in.");
    } catch (error) {
      showStatus(`Sign-in failed: ${error.message}`, true);
    }
  });

  signOutButton.addEventListener("click", async () => {
    try {
      await signOut(auth);
      showStatus("Signed out.");
    } catch (error) {
      showStatus(`Could not sign out: ${error.message}`, true);
    }
  });

  productForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = new FormData(productForm);
    const file = form.get("photo");
    const user = auth.currentUser;
    if (!user || user.uid !== adminUid) {
      showStatus("Sign in with the authorized owner account first.", true);
      return;
    }
    if (!(file instanceof File) || !file.type.startsWith("image/") || file.size > 5 * 1024 * 1024) {
      showStatus("Choose an image no larger than 5 MB.", true);
      return;
    }

    const name = form.get("name").trim();
    const category = form.get("category");
    const fileName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
    const imageRef = ref(storage, `jerseys/${user.uid}/${Date.now()}-${fileName}`);
    const submitButton = productForm.querySelector('button[type="submit"]');
    submitButton.disabled = true;
    showStatus("Uploading jersey photo…");
    try {
      await uploadBytes(imageRef, file, { contentType: file.type });
      const imageUrl = await getDownloadURL(imageRef);
      await addDoc(collection(db, "jerseys"), {
        name,
        category,
        price: 35000,
        imageUrl,
        createdAt: serverTimestamp(),
      });
      productForm.reset();
      showStatus("Jersey added to the public storefront.");
    } catch (error) {
      showStatus(`Upload failed: ${error.message}`, true);
    } finally {
      submitButton.disabled = false;
    }
  });
}
