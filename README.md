# Philopateer Scout Team — Website

Static site (GitHub Pages) + Firebase (free plan) for accounts and data.

## Files
- `index.html` – the whole website
- `firebase-config.js` – YOUR Firebase settings, admin email, and the 20 رهط names
- `firestore.rules` – database security rules (paste into Firebase)
- `logo.jpg` – the team logo
- `photos/`, `files/` – put photos and PDFs here (see "Adding photos/PDFs")

## 1. Create the Firebase project
1. Go to https://console.firebase.google.com and sign in with Google.
2. **Create a project** → name it `philopateer-scout` → you can turn Google Analytics off → Create.
3. In the left menu: **Build → Authentication → Get started → Sign-in method → Email/Password → Enable → Save.**
4. **Build → Firestore Database → Create database** → choose a location close to Egypt (e.g. `eur3` / `europe-west`) → **Production mode** → Create.

## 2. Add the security rules
1. Firestore Database → **Rules** tab.
2. Open `firestore.rules`, replace `your-admin-email@gmail.com` with the admin's real email (lowercase), copy everything, paste it into the Rules editor → **Publish**.

## 3. Get your Firebase config
1. Project settings (gear icon) → **General** → scroll to "Your apps" → click the **`</>` (Web)** icon.
2. App nickname: `scout-site` → Register app (don't tick Hosting).
3. Copy the `firebaseConfig` values into `firebase-config.js` (replace each `PASTE_HERE`).
4. In the same file set `ADMIN_EMAILS` to the admin email (same email as in the rules).

## 4. Put it on GitHub
1. Create an account at https://github.com if you don't have one.
2. Click **+ → New repository** → name: `philopateer-scout` → **Public** → Create repository.
3. Click **uploading an existing file**, drag ALL the files and folders from this project (index.html, firebase-config.js, firestore.rules, logo.jpg, README.md, photos, files), then **Commit changes**.
   (Folders: GitHub only uploads folders that have files in them — that's fine.)

## 5. Make it public (GitHub Pages)
1. Repository → **Settings → Pages**.
2. Source: **Deploy from a branch** → Branch: **main** → folder **/(root)** → **Save**.
3. Wait 1–2 minutes. Your site will be at: `https://YOUR-USERNAME.github.io/philopateer-scout/`

## 6. Allow your site to log in
Firebase Console → **Authentication → Settings → Authorized domains → Add domain** → enter `YOUR-USERNAME.github.io`.
(Without this, login will fail on the public site.)

## 7. First use
1. Open your site and **create the admin account first**, using the admin email and a strong password.
2. Add an event, then share the link with the members; they create their own accounts and get their ID + QR.
3. To take attendance: admin → "تسجيل الحضور" → choose the event → scan the QR (Chrome) or type the ID.

## Adding photos/PDFs
Uploads are done through GitHub (free, no billing needed):
1. Repo → open the `photos` or `files` folder → **Add file → Upload files** → Commit.
2. On the site (admin): use the path, e.g. `photos/camp1.jpg` or `files/program.pdf`.
   For an event's files, write one per line: `برنامج الرحلة | files/trip.pdf`
You can also use any `https://` link instead.

## Notes
- The Firebase `apiKey` in the config is safe to publish; the security comes from the rules in step 2.
- Free plan limits are far above what a scout team needs.
- Change the رهط names or count in `firebase-config.js`.
