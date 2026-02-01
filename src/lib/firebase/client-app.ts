import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  projectId: 'studio-1941713272-7f97c',
  appId: '1:869700684668:web:da9433023353d469da32f9',
  storageBucket: 'studio-1941713272-7f97c.appspot.com',
  apiKey: 'AIzaSyAnLljlVIxrrvf1Y0cSa2kO7CQFrpfBV_U',
  authDomain: 'studio-1941713272-7f97c.firebaseapp.com',
  messagingSenderId: '869700684668',
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const storage = getStorage(app);

export { app, auth, storage };
