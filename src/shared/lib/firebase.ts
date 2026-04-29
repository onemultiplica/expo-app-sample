import Constants from "expo-constants";
import { FirebaseApp, FirebaseOptions, getApp, getApps, initializeApp } from "firebase/app";
import { Auth, getAuth } from "firebase/auth";

type ExpoExtra = {
  firebase?: Partial<FirebaseOptions>;
};

function readFirebaseConfig(): FirebaseOptions {
  const extra = (Constants.expoConfig?.extra ?? {}) as ExpoExtra;
  const fromExtra = extra.firebase ?? {};

  return {
    apiKey: fromExtra.apiKey ?? process.env.EXPO_PUBLIC_FIREBASE_API_KEY ?? "",
    authDomain: fromExtra.authDomain ?? process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN ?? "",
    projectId: fromExtra.projectId ?? process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID ?? "",
    storageBucket: fromExtra.storageBucket ?? process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET ?? "",
    messagingSenderId:
      fromExtra.messagingSenderId ?? process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID ?? "",
    appId: fromExtra.appId ?? process.env.EXPO_PUBLIC_FIREBASE_APP_ID ?? "",
  };
}

function getFirebaseApp(): FirebaseApp {
  if (getApps().length > 0) {
    return getApp();
  }

  return initializeApp(readFirebaseConfig());
}

export const firebaseApp: FirebaseApp = getFirebaseApp();
export const firebaseAuth: Auth = getAuth(firebaseApp);
