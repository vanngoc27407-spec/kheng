// Firebase core
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

// Config của bạn
const firebaseConfig = { 
  apiKey: "AIzaSyDbZdgZHGgiD8k4N7M0ubGBswwogOGpH-Q", 
  authDomain: "khang-da964.firebaseapp.com", 
  projectId: "khang-da964", 
  storageBucket: "khang-da964.firebasestorage.app", 
  messagingSenderId: "949293189093", 
  appId: "1:949293189093:web:e131ff0e57f7e2dc3c110c"
};

// Init
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Export
export { auth };