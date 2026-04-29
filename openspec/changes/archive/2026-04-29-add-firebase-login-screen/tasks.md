## 1. Configuración y dependencias

- [x] 1.1 Añadir dependencia `firebase` (imports modulares) con versiones compatibles con Expo SDK 54
- [x] 1.2 Crear `.env.example` con variables `EXPO_PUBLIC_FIREBASE_*` requeridas y documentar en README del change o en `docs/` cómo obtenerlas desde la consola Firebase
- [x] 1.3 Exponer variables en `app.config.ts` o `app.json` + `extra` según convención del proyecto (sin commitear `.env` con secretos reales)

## 2. Inicialización de Firebase

- [x] 2.1 Crear módulo `src/shared/lib/firebase.ts` (o `src/features/auth/lib/`) que inicialice `initializeApp` y `getAuth` una sola vez
- [x] 2.2 Exportar instancia de `Auth` tipada para uso en la feature de login

## 3. UI y lógica de login

- [x] 3.1 Crear `src/features/auth/screens/LoginScreen.tsx` con campos email/contraseña, validación de formato, estados loading/error y accesibilidad básica
- [x] 3.2 Implementar `signInWithEmailAndPassword` con manejo de errores mapeados a mensajes en español
- [x] 3.3 Añadir ruta Expo Router, por ejemplo `app/(auth)/login.tsx`, que renderice `LoginScreen`

## 4. Navegación y verificación

- [x] 4.1 Añadir enlace o redirección mínima desde la home hacia `/login` (o documentar URL) para prueba manual
- [x] 4.2 Smoke test: login válido, credencial incorrecta, email inválido, verificación en iOS y Android o emuladores
