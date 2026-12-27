# Private jersey uploads

The public storefront shows the four supplied jersey sets. The admin page adds
products to Firebase, with public reads and writes restricted by Firestore and
Storage rules.

1. Create a Firebase project, register a Web app, and enable Email/Password in
   Authentication. Create the owner account using the email you chose for
   LA CREAM and create a Firestore database and Storage bucket.
2. In Project settings → General, copy the Web app configuration into
   `firebase-config.js`. In Authentication → Users, copy the owner's UID.
   Replace `PASTE_OWNER_AUTH_UID` in `firebase-config.js`, `firestore.rules`,
   and `storage.rules` with that UID.
3. Publish `firestore.rules` in Firestore Database → Rules and `storage.rules`
   in Storage → Rules. Do not allow public writes.
4. In the GitHub repository, open Settings → Pages and set the source to
   **GitHub Actions**. Approve the deployment workflow in Actions if GitHub
   requests approval.
5. Open `/admin.html` on the deployed site and sign in with the owner account.
   Uploads appear in the public jersey catalog and are priced at UGX 35,000.

The Firebase Web app configuration is visible to site visitors by design.
Access control is enforced by the Firebase rules and the owner's UID, not by
keeping the web configuration secret.
