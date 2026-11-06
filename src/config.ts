import type { FirebaseOptions } from 'firebase/app';

// Firebase web config. These values are public by design (they identify the
// project, they do not grant access); access is controlled by database.rules.json.
// Leave null to run in single-browser demo mode.
export const firebaseConfig: FirebaseOptions | null = null;
