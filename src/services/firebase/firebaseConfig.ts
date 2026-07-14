import {initializeApp, setLogLevel} from 'firebase/app';
import {getAuth} from 'firebase/auth';
import {getFirestore} from 'firebase/firestore';
import {getFirebaseConfig} from '@/config';

const initFirebaseApp = () => {
  const config = getFirebaseConfig();
  if (!config.apiKey) {
    throw new Error(
      'Firebase API key is undefined. This usually means react-native-config has not compiled your .env file into the native build.\n\n' +
      'Please resolve this by running:\n' +
      '1. cd android && ./gradlew clean && cd ..\n' +
      '2. npm run android (or npm run ios)'
    );
  }
  setLogLevel('error');
  return initializeApp(config);
};

const app = initFirebaseApp();

export const auth = getAuth(app);
export const db = getFirestore(app);

export const getFirebaseAuth = () => auth;
export const getFirebaseFirestore = () => db;

export const initFirebase = () => app;
