// Firebase Configuration
// Substitua pelas suas credenciais do Firebase

const firebaseConfig = {
    apiKey: "AIzaSyDx3xxxxxxxxxxxxxxxxxxxxxxxx",
    authDomain: "stockpro-xxxxx.firebaseapp.com",
    projectId: "stockpro-xxxxx",
    storageBucket: "stockpro-xxxxx.appspot.com",
    messagingSenderId: "xxxxxxxxxx",
    appId: "1:xxxxxxxxxx:web:xxxxxxxxxxxxxxxxxx"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Get Firebase services
const db = firebase.firestore();
const auth = firebase.auth();

// Set up authentication persistence
auth.setPersistence(firebase.auth.Auth.Persistence.LOCAL)
    .catch((error) => console.error("Erro ao configurar persistência:", error));

// Export for use in other files
window.firebaseDB = db;
window.firebaseAuth = auth;
