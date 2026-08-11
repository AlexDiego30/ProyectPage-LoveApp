// Configuración de Firebase - TEMPLATE
// Copia este archivo como firebase-config.js y reemplaza con tus credenciales
const firebaseConfig = {
    apiKey: "TU_API_KEY_AQUI",
    authDomain: "TU_PROYECTO.firebaseapp.com",
    projectId: "TU_PROJECT_ID",
    storageBucket: "TU_PROYECTO.appspot.com",
    messagingSenderId: "TU_SENDER_ID",
    appId: "TU_APP_ID",
    measurementId: "TU_MEASUREMENT_ID"
};

// Inicializar Firebase
firebase.initializeApp(firebaseConfig);

// Servicios
const db = firebase.firestore();
const storage = firebase.storage();
const auth = firebase.auth();
