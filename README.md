# GIKI Connect

A student-built hub for GIKI (Topi, Swabi): a campus guide, an
admin-moderated photo wall, a daily "what happened today" log,
announcements, an events calendar, and category forums — restricted to
`@giki.edu.pk` email addresses.

Built with **Next.js** (App Router) + **Firebase** (Auth, Firestore,
Storage) + **Tailwind CSS**. No paid backend required — it runs entirely
on Firebase's free "Spark" plan for a student-sized user base.

---

## 1. Create your Firebase project (one-time, ~10 minutes)

1. Go to [console.firebase.google.com](https://console.firebase.google.com) → **Add project** → name it e.g. `giki-connect` → finish the wizard (Google Analytics is optional, skip it).
2. **Add a web app**: on the project overview page click the **`</>`** icon → register app (nickname anything) → you'll get a `firebaseConfig` object. Keep this tab open, you'll need the values in step 3.
3. **Enable Authentication**: left sidebar → *Build → Authentication* → *Get started* → *Sign-in method* tab → enable **Email/Password**.
4. **Enable Firestore**: left sidebar → *Build → Firestore Database* → *Create database* → start in **production mode** → pick a region close to Pakistan (e.g. `asia-south1` or `europe-west` if that's not offered).
5. **Enable Storage**: left sidebar → *Build → Storage* → *Get started* → same region as Firestore.
6. **Deploy the security rules in this repo:**
   - Firestore → *Rules* tab → paste the contents of `firestore.rules` (in this project) → *Publish*.
   - Storage → *Rules* tab → paste the contents of `storage.rules` → *Publish*.
   - These rules are what actually enforce the `@giki.edu.pk`-only restriction and the admin-only permissions — the app's UI checks are just for convenience.

## 2. Configure the app

1. Copy `.env.local.example` to `.env.local`.
2. Fill in the six `NEXT_PUBLIC_FIREBASE_*` values from the `firebaseConfig` object you copied in step 1.2.
3. Leave `NEXT_PUBLIC_ALLOWED_EMAIL_DOMAIN=giki.edu.pk` as is (change it only if your institute email domain is different).

## 3. Run it locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## 4. Make yourself the admin

1. Sign up in the app normally with your own `@giki.edu.pk` email.
2. In the Firebase console → Firestore Database → `users` collection → find your document (matches your Firebase Auth UID) → edit the `role` field from `student` to `admin`.
3. Refresh the app — you'll now see an **Admin** tab in the navbar, where you approve/reject photo and day-log submissions and post announcements/events.

> Note: a user can never set their own `role` to `admin` through the app — the Firestore rules block that. It has to be set by you, the first admin, directly in the console. Once you're admin, you can promote other users by editing their `role` field the same way.

## 5. How moderation works

- Photos and day-log entries are created with `status: "pending"`.
- On the Admin page you can **Approve** (makes it public) or **Reject & delete** (removes it).
- If you don't act within **24 hours**, a pending item is automatically flipped to `approved` the next time anyone loads the public gallery/diary page (this is a lightweight, no-server workaround — you don't need a paid Firebase plan for it). You can change the 24-hour window in `src/lib/constants.js` (`AUTO_APPROVE_HOURS`).

## 6. Deploy so students can use it

The easiest path, since you're keeping this on GitHub:

1. Push this project to a new GitHub repository.
2. Go to [vercel.com](https://vercel.com) → sign in with GitHub → **Add New Project** → import your repo.
3. In the Vercel project's **Environment Variables** settings, add the same variables from your `.env.local` (all the `NEXT_PUBLIC_FIREBASE_*` ones, plus `NEXT_PUBLIC_ALLOWED_EMAIL_DOMAIN`).
4. Click **Deploy**. Vercel gives you a free `https://your-project.vercel.app` link — share that with students.
5. Every time you push to GitHub, Vercel redeploys automatically.

(Vercel's free tier is enough for a single university's worth of traffic. Firebase's free Spark plan covers generous Firestore reads/writes and 5GB of Storage, which is plenty to start — you can watch usage under Firebase console → Usage and billing.)

## 7. Project structure

```
src/
  app/            → one folder per route (guide, gallery, diary, announcements, events, forums, admin, profile, login, signup)
  components/     → shared UI (Navbar, cards, AuthGate, StampBadge…)
  context/        → AuthContext (login/signup/logout + user profile)
  lib/
    firebase.js         → Firebase SDK init
    firestoreHelpers.js → all reads/writes to Firestore & Storage
    constants.js        → allowed email domain, forum categories, departments
```

## 8. Editing content

- **Guide page** (`src/app/guide/page.js`): plain JSX text — edit directly to correct or expand any section (hostel rules, contacts, etc.).
- **Forum categories**: edit the `FORUM_CATEGORIES` array in `src/lib/constants.js`.
- **Departments list** (used in the guide and profile dropdown): edit `DEPARTMENTS` in the same file.

## 9. Ideas for what to add next

- Push notifications for new announcements (Firebase Cloud Messaging).
- A "verified" badge for students once their email is confirmed (the code already sends a verification email on signup — you can require `emailVerified` before allowing posts).
- Class timetable upload/search, cafeteria menu, lost & found as its own dedicated page instead of a forum category, once usage shows it's needed.

---

Built as an unofficial, student-run project — not affiliated with GIKI's administration.
