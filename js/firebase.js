import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";
import { initializeFirestore } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

  const firebaseConfig = {
    apiKey: "AIzaSyA-zBklMdRFCsdwgB-JHF3zGqMhis-6QhA",
    authDomain: "phong-spck.firebaseapp.com",
    projectId: "phong-spck",
    storageBucket: "phong-spck.firebasestorage.app",
    messagingSenderId: "214578528425",
    appId: "1:214578528425:web:255de822af6006897b29b8",
    measurementId: "G-0WKKM0YD29"
  };

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
// 2. THAY THẾ dòng getFirestore(app) cũ bằng đoạn cấu hình ép chạy Long-Polling này:
export const db = initializeFirestore(app, {
    experimentalForceLongPolling: true, 
});