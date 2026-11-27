# Conectar tu propio Firebase

No se incluyeron las credenciales ni el firebaseConfig.ts del autor.

1. Abre https://console.firebase.google.com/ y crea o selecciona tu proyecto.
2. En Configuración del proyecto → General → Tus apps, pulsa el icono Web (</>), registra la app con un nombre y deja Hosting desactivado. Aunque se ejecuta en Expo, usamos el SDK JavaScript y su configuración Web.
3. En Configuración del SDK elige Configuración. Verás el objeto firebaseConfig.
4. Copia `.env.example` como `.env.local` en la raíz de este proyecto y reemplaza los seis valores:

| Firebase | Variable en .env.local |
| --- | --- |
| apiKey | EXPO_PUBLIC_FIREBASE_API_KEY |
| authDomain | EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN |
| projectId | EXPO_PUBLIC_FIREBASE_PROJECT_ID |
| storageBucket | EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET |
| messagingSenderId | EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID |
| appId | EXPO_PUBLIC_FIREBASE_APP_ID |

5. En Compilación (Build) → Authentication → Comenzar → Método de acceso, activa Correo electrónico/contraseña y guarda. La app permite registrar usuarios desde su pantalla inicial.
6. En Compilación → Firestore Database, crea una base Cloud Firestore Standard con ID `(default)`, selecciona la región adecuada y comienza con reglas de producción.
7. En Firestore → Reglas, pega el contenido de `firestore.rules` de este proyecto y pulsa Publicar. Las reglas permiten a usuarios autenticados leer el feed compartido y crear reportes con su propia identidad. Todos los usuarios registrados pueden ver todos los reportes; es el modelo del repo original. Si necesitas acceso solo por empresa o usuarios invitados, hay que agregar roles y membresías antes de usar datos reales.
8. Detén el servidor Expo existente con Ctrl+C y ejecuta `npx expo start --clear`. Las variables EXPO_PUBLIC se incorporan al bundle al iniciar.
9. Registra una cuenta, crea un reporte, comprueba la colección `incidents` en Firestore y abre su detalle. Cierra y vuelve a abrir la app para comprobar la persistencia de la sesión.

No necesitas habilitar Anonymous Auth, Analytics, Storage, descargar google-services.json ni crear una cuenta de servicio para las funciones actuales. No se suben fotografías. Si pruebas web y Firebase indica unauthorized-domain, revisa Authentication → Configuración → Dominios autorizados y agrega el dominio de tu despliegue/desarrollo.

Los valores EXPO_PUBLIC son configuración del cliente y se pueden leer en el bundle; nunca pongas claves privadas de cuentas de servicio aquí. La protección de los datos la aplican Authentication y las reglas de Firestore.

Sin configuración se muestra la pantalla de acceso original. Para registrar una cuenta o iniciar sesión necesitas completar `.env.local`. No hay modo demo en la app. El formulario conserva la categoría fija `Network Security` del repositorio original.

Fuentes oficiales:
- https://firebase.google.com/docs/web/setup
- https://docs.expo.dev/guides/using-firebase/
- https://firebase.google.com/docs/auth/web/password-auth
- https://firebase.google.com/docs/firestore/security/rules-conditions
