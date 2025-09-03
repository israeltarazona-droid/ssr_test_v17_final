import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyC8xFphYFcmmTv02XO2Q7ReJpYCVvdyTy0",
  authDomain: "ssr-test-v17-final.firebaseapp.com",
  projectId: "ssr-test-v17-final",
  storageBucket: "ssr-test-v17-final.firebasestorage.app",
  messagingSenderId: "578958138227",
  appId: "1:578958138227:web:e1f9ce9e4adfa4316a4306",
  measurementId: "G-60587KR0KN"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));
