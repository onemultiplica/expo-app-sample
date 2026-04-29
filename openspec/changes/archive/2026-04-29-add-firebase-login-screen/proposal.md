## Why

La aplicación Expo aún no ofrece autenticación; los usuarios no pueden identificarse ni acceder a flujos protegidos. Se requiere una pantalla de inicio de sesión integrada con **Firebase Authentication** para habilitar acceso seguro de forma estándar en iOS y Android.

## What Changes

- Añadir dependencias oficiales de Firebase para React Native / Expo (Auth y configuración del proyecto).
- Configurar el proyecto Firebase (app en consola) y variables de entorno / `app.config` según el flujo Expo recomendado.
- Nueva pantalla de **login** (UI accesible: email/contraseña como mínimo viable) con estados de carga, error y validación básica.
- Enrutado con **Expo Router**: ruta dedicada (p. ej. `(auth)/login`) y preparación para redirigir post-login (stack protegido en fase posterior si aplica).
- Documentar pasos manuales (creación de proyecto Firebase, descarga de `google-services.json` / `GoogleService-Info.plist` si se usan builds nativos, o uso de Expo sin secretos en cliente).

## Capabilities

### New Capabilities

- `firebase-login`: Pantalla de login, integración con Firebase Auth (email/contraseña), manejo de sesión básico y mensajes de error legibles para el usuario.

### Modified Capabilities

- _(ninguno: no existen specs previas en `openspec/specs/`)._

## Impact

- **Código**: nuevas rutas bajo `app/`, posible feature `src/features/auth/`, providers o hooks de sesión, actualización de `package.json` y configuración Expo.
- **Dependencias**: SDK Firebase compatible con Expo SDK 54.
- **Operación**: proyecto Firebase en consola, reglas de Auth y (si aplica) variables de entorno locales no versionadas con secretos reales.
- **Riesgo**: credenciales mal gestionadas; mitigación: usar plantillas `.env.example` y nunca commitear claves privadas.
