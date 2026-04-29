# Mobile Quality Gates (Expo / React Native)

## Reglas de codigo

- TypeScript estricto por defecto.
- Evitar `any` sin justificacion.
- Evitar logica de negocio en componentes visuales.
- Reutilizar servicios, hooks y componentes existentes.
- No duplicar llamadas API ni secretos hardcodeados.
- Contemplar estados loading/error/empty cuando aplique.

## Reglas Expo / RN

- Considerar diferencias iOS y Android.
- Validar permisos nativos involucrados.
- No introducir librerias nativas sin verificar compatibilidad Expo.
- Si cambia configuracion nativa o dependencias nativas, evaluar impacto en EAS/build.

## Checklist minimo antes de cerrar tarea

1. `npm run typecheck` (si existe)
2. `npm run lint` (si existe)
3. `npm test` (si existe)
4. `npx expo-doctor`
5. `npx expo start --clear` (smoke de arranque)
6. smoke manual de flujos criticos en iOS y Android
7. revision de variables de entorno y versionado para release (si aplica)

## Criterio de aceptacion

La tarea se considera terminada cuando:

- no hay errores de TypeScript/lint bloqueantes
- el flujo funcional principal arranca y navega correctamente
- los riesgos relevantes (arquitectura, navegacion, seguridad, release) quedaron evaluados
