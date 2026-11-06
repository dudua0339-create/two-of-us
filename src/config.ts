import type { FirebaseOptions } from 'firebase/app';

// Firebase web config. These values are public by design (they identify the
// project, they do not grant access); access is controlled by database.rules.json.
// Set to null to run in single-browser demo mode.
export const firebaseConfig: FirebaseOptions | null = {
  apiKey: 'AIzaSyBfo7rRaTgW5bYPmyI7mFYJ_U7XTobiVkU',
  authDomain: 'two-of-us-6c8e3.firebaseapp.com',
  databaseURL: 'https://two-of-us-6c8e3-default-rtdb.asia-southeast1.firebasedatabase.app',
  projectId: 'two-of-us-6c8e3',
  storageBucket: 'two-of-us-6c8e3.firebasestorage.app',
  messagingSenderId: '111437916016',
  appId: '1:111437916016:web:42b7be69838715dafc11b5',
};
