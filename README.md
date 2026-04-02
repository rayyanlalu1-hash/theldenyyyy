# Theldenny Secure Meeting

A high-performance, P2P-based video conferencing application built with React, Firebase, and PeerJS.

## Deployment Instructions (Vercel / GitHub)

To host this application yourself on Vercel, follow these steps:

### 1. GitHub Setup
1. Download this code and push it to a new GitHub repository.

### 2. Firebase Console Setup
1. Go to the [Firebase Console](https://console.firebase.google.com/).
2. Select your project.
3. **Authentication:**
   - Go to **Authentication > Settings > Authorized domains**.
   - Add your Vercel domain (e.g., `your-app.vercel.app`) to the list. **This is critical for sign-in to work.**
4. **Firestore:**
   - Ensure you have a Firestore database created.
   - Deploy the `firestore.rules` file from this project to your Firebase project.

### 3. Vercel Deployment
1. Connect your GitHub repository to Vercel.
2. In the **Environment Variables** section of your Vercel project settings, add the following variables:
   - `VITE_FIREBASE_API_KEY`
   - `VITE_FIREBASE_AUTH_DOMAIN`
   - `VITE_FIREBASE_PROJECT_ID`
   - `VITE_FIREBASE_STORAGE_BUCKET`
   - `VITE_FIREBASE_MESSAGING_SENDER_ID`
   - `VITE_FIREBASE_APP_ID`
   - `VITE_FIREBASE_DATABASE_ID` (usually `(default)`)
   - `GEMINI_API_KEY` (if you use AI features)

### 4. Local Development
1. Run `npm install`.
2. Create a `.env` file based on `.env.example`.
3. Run `npm run dev`.

## Features
- **P2P Video/Audio:** Secure, low-latency communication using PeerJS.
- **Real-time Collaboration:** Powered by Firestore.
- **Secure Auth:** Google and Email/Password authentication.
- **Immersive Mode:** Full-screen video with hidden UI controls.
- **Pre-join Screen:** Configure your devices before entering.
