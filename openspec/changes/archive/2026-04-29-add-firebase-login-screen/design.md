## Context

El proyecto es una app **Expo (SDK 54)** con **Expo Router**, TypeScript estricto y estructura por features bajo `src/`. No existe autenticación previa. Firebase Auth es el proveedor elegido para login con email/contraseña en iOS y Android.

## Goals / Non-Goals

**Goals:**

- Integrar Firebase en el cliente Expo de forma alineada con la documentación actual (Auth).
- Entregar una pantalla de login usable con validación básica, loading y errores.
- Dejar preparada la inicialización de Firebase en un único punto (evitar inicialización duplicada).
- Documentar configuración externa (consola Firebase, variables de entorno) sin versionar secretos.

**Non-Goals:**

- Registro completo de usuarios, recuperación de contraseña por email, o proveedores sociales (Google, Apple) en esta primera entrega, salvo que el esfuerzo sea trivial y acotado.
- Reglas de seguridad de Firestore/Storage o backend propio.
- Persistencia avanzada de sesión más allá de lo que provee el SDK por defecto en la app.

## Decisions

1. **Firebase JS SDK (`firebase` npm) vía Auth modular** para Expo Managed, en lugar de `@react-native-firebase/auth` (típicamente orientado a prebuild nativo), para reducir fricción en workflow managed inicial. Si más adelante se requiere prebuild/EAS con archivos nativos, se puede migrar con change dedicado.

2. **Configuración por variables de entorno** (`EXPO_PUBLIC_*` para valores seguros de exponer al bundle, nunca API keys restringidas solo servidor). Documentar en `.env.example` sin valores reales.

3. **Ubicación de UI**: feature `auth` con pantalla `LoginScreen` y ruta Expo Router, por ejemplo `app/(auth)/login.tsx` que reexporta o compone desde `src/features/auth/`.

4. **Flujo de navegación**: pantalla accesible por ruta; la redirección global post-login (tabs vs auth) puede quedar como tarea explícita mínima (placeholder o redirect simple) para no bloquear la pantalla.

5. **Manejo de errores**: mapear códigos comunes de Firebase Auth a mensajes en español en una capa delgada (`mapAuthError` o similar).

## Risks / Trade-offs

- [Exposición de config en cliente] → Mitigación: usar solo claves pensadas para cliente; restricciones en consola Firebase (dominio/bundle).

- [Bundle size por SDK Firebase] → Mitigación: imports modulares (`import { getAuth } from 'firebase/auth'`).

- [Diferencias iOS/Android en flujos Auth] → Mitigación: probar en ambos; documentar en tasks smoke manual.

## Migration Plan

1. Añadir dependencias y config documentada.
2. Implementar pantalla y prueba manual login/logout básico.
3. Sin datos de migración de usuarios (greenfield).

## Open Questions

- Si el equipo exige **Google Sign-In** en el mismo release, ampliar el change o crear change hijo antes de cerrar tasks.
