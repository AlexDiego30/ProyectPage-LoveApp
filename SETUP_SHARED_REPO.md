# Instrucciones para Repositorio Compartido

## Estructura de Ramas
- `main` (o `master`): Rama principal para producción
- `develop`: Rama de desarrollo

## Configuración Inicial

### 1. Conectar con el repositorio compartido
```bash
cd C:/Users/alexc/Desktop/Universidad/Cariño-Shared
git remote add origin https://github.com/TU_USUARIO/TU_REPO_COMPARTIDO.git
```

### 2. Crear ramas y hacer push inicial
```bash
# Crear rama develop
git checkout -b develop

# Push de ambas ramas
git push -u origin main
git push -u origin develop
```

### 3. Configurar Firebase para este proyecto

#### Paso 1: Crear un nuevo proyecto de Firebase
1. Ve a Firebase Console: https://console.firebase.google.com
2. Crea un nuevo proyecto (diferente al actual)
3. Habilita los servicios necesarios:
   - Firestore Database
   - Storage
   - Authentication (opcional)

#### Paso 2: Configurar credenciales
1. Renombra el archivo template:
   ```bash
   cd js
   rename firebase-config.template.js firebase-config.js
   ```

2. Abre `js/firebase-config.js` y reemplaza con las credenciales del nuevo proyecto:
   ```javascript
   const firebaseConfig = {
       apiKey: "TU_NUEVA_API_KEY",
       authDomain: "TU_NUEVO_PROYECTO.firebaseapp.com",
       projectId: "TU_NUEVO_PROJECT_ID",
       storageBucket: "TU_NUEVO_PROYECTO.appspot.com",
       messagingSenderId: "TU_NUEVO_SENDER_ID",
       appId: "TU_NUEVO_APP_ID",
       measurementId: "TU_NUEVO_MEASUREMENT_ID"
   };
   ```

#### Paso 3: Configurar reglas de seguridad
En Firebase Console, cambia las reglas a modo test:

**Firestore Rules:**
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if true;
    }
  }
}
```

**Storage Rules:**
```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /{allPaths=**} {
      allow read, write: if true;
    }
  }
}
```

### 4. Configurar Firebase Hosting (opcional)
Si quieres desplegar este proyecto:
```bash
firebase login
firebase init hosting
# Selecciona el nuevo proyecto de Firebase
# Configura el directorio público como "."
firebase deploy
```

## Archivos Excluidos
Los siguientes archivos están en .gitignore y NO se incluirán en el repo compartido:
- `firebase.json` (configuración de Firebase Hosting)
- `.firebaserc` (configuración de proyecto Firebase)
- `.firebase/` (caché de Firebase)
- `cors.json` (configuración CORS de Storage)
- `js/firebase-config.js` (credenciales de Firebase)

## Archivos Incluidos
- Todos los archivos HTML, CSS y JS del proyecto
- `js/firebase-config.template.js` (template para configurar Firebase)
- `.gitignore` actualizado
- `README.md`

## Flujo de Trabajo Sugerido
```bash
# Desarrollo
git checkout develop
# Hacer cambios
git add .
git commit -m "mensaje"
git push origin develop

# Fusionar a main
git checkout main
git merge develop
git push origin main
```

## Importante
- Este proyecto es INDEPENDIENTE del proyecto original en `Cariño`
- Usa un proyecto de Firebase diferente
- Las credenciales están protegidas por .gitignore
- Cada persona que clone este repo debe configurar su propio `firebase-config.js`
