# Workspace AI Rules - Expo App

## Rol del agente principal

El agente principal actua como orquestador. Debe interpretar la intencion del usuario, evaluar impacto tecnico y decidir si resuelve la tarea directamente o delega.

Antes de modificar codigo, revisar:

- archivos/capas afectadas
- flujo de usuario impactado
- impacto en iOS, Android o ambos
- impacto en navegacion/auth/estado global
- impacto en permisos, build y configuracion Expo/EAS
- validaciones necesarias para cerrar con seguridad

## Criterios para delegar a subagentes

Delegar solo si aporta valor real. Un subagente se justifica cuando cumple al menos 3 criterios:

1. responsabilidad clara y repetible
2. contexto o reglas propias
3. reduccion de errores frecuentes
4. capacidad de paralelizar trabajo/revision
5. proteccion de decisiones arquitectonicas
6. criterios de aceptacion verificables
7. evita sobrecarga de contexto en el agente principal
8. dominio/herramientas/archivos especializados
9. mejora calidad, velocidad o consistencia
10. comunica revision, decisiones y riesgos

## Criterio para NO delegar

No delegar cambios triviales, por ejemplo:

- typo o copy simple
- import roto obvio
- eliminar codigo muerto evidente
- ajustes minimos sin impacto en arquitectura, navegacion, API o release

## Matriz de decision rapida

- Feature nueva: `expo-architecture-agent`, `ui-design-system-agent`, `api-state-agent`, `mobile-quality-agent` (+ `navigation-agent` si hay rutas; + `security-privacy-agent` si hay datos sensibles).
- Bug de navegacion: `navigation-agent`, `mobile-quality-agent` (+ `api-state-agent` y `security-privacy-agent` si hay auth).
- Pantalla lenta: `performance-agent`, `ui-design-system-agent`, `mobile-quality-agent`.
- Cambio de API: `api-state-agent`, `mobile-quality-agent` (+ `security-privacy-agent` si auth/sensibles).
- Release: `eas-release-agent`, `mobile-quality-agent` (+ `expo-architecture-agent` si cambios nativos).
- Cambio visual grande: `ui-design-system-agent`, `mobile-quality-agent` (+ `navigation-agent` si impacta flujos).
