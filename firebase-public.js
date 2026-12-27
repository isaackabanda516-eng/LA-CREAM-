import { firebaseConfig, isFirebaseConfigured } from "./firebase-config.js";

if (isFirebaseConfigured) {
  const [{ initializeApp }, { collection, getDocs, getFirestore }] = await Promise.all([
    import("https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js"),
    import("https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js"),
  ]);
  const app = initializeApp(firebaseConfig);
  const db = getFirestore(app);
  const grid = document.querySelector(".product-grid");

  try {
    const snapshot = await getDocs(collection(db, "jerseys"));
    snapshot.forEach((product) => {
      const item = product.data();
      const card = document.createElement("article");
      card.className = "product-card";
      card.dataset.category = item.category;

      const imageBox = document.createElement("div");
      imageBox.className = "product-image";
      const image = document.createElement("img");
      image.src = item.imageUrl;
      image.alt = `${item.name} jersey and shorts set`;
      const addButton = document.createElement("button");
      addButton.className = "quick-add";
      addButton.type = "button";
      addButton.dataset.name = item.name;
      addButton.dataset.price = String(item.price);
      addButton.setAttribute("aria-label", `Add ${item.name} to bag`);
      addButton.textContent = "Add to bag";
      imageBox.append(image, addButton);

      const info = document.createElement("div");
      info.className = "product-info";
      const details = document.createElement("div");
      const name = document.createElement("h3");
      name.textContent = item.name;
      const description = document.createElement("p");
      description.textContent = "Jersey top + shorts";
      details.append(name, description);
      const price = document.createElement("strong");
      price.textContent = `UGX ${Number(item.price).toLocaleString("en-UG")}`;
      info.append(details, price);
      card.append(imageBox, info);
      grid.append(card);
    });
  } catch (error) {
    console.error("Could not load the jersey catalog from Firebase.", error);
  }
}
