# OpenSpec en este proyecto

Este repositorio incluye **OpenSpec** como flujo de trabajo orientado a especificaciones (schema `spec-driven`). Sirve para proponer cambios, generar artefactos (propuesta, diseño, tareas) e implementarlos de forma ordenada antes de tocar código de producción.

## Requisitos

1. **CLI de OpenSpec** instalado y disponible en el `PATH` (comando `openspec` en la terminal).
2. Ejecutar los comandos desde la **raíz del repositorio**.

Si al invocar los workflows del IDE (`/opsx:*`) el agente no encuentra `openspec`, instálalo o actualízalo según la documentación oficial del proyecto OpenSpec que uses en tu entorno.

## Configuración

La configuración vive en:

- [`openspec/config.yaml`](openspec/config.yaml)

Ahí se define el **schema** (`spec-driven` en este repo). Opcionalmente puedes ampliar:

- **`context`**: contexto del proyecto (stack, convenciones, dominio) que la IA usa al crear artefactos.
- **`rules`**: reglas por tipo de artefacto (`proposal`, `tasks`, etc.).

## Firebase Auth (Login)

Para el change `add-firebase-login-screen`, configura variables locales usando:

```bash
cp .env.example .env
```

Completa en `.env`:

- `EXPO_PUBLIC_FIREBASE_API_KEY`
- `EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN`
- `EXPO_PUBLIC_FIREBASE_PROJECT_ID`
- `EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET`
- `EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
- `EXPO_PUBLIC_FIREBASE_APP_ID`

Estas variables se exponen mediante `app.config.ts` en `expo.extra.firebase` para consumo del cliente Expo.  
No commitear secretos reales.

## Conceptos rápidos

| Concepto | Descripción |
|----------|-------------|
| **Change** | Un cambio con nombre en kebab-case, carpeta bajo `openspec/changes/<nombre>/`. |
| **Artefactos** | Archivos generados por el flujo (por ejemplo `proposal.md`, `design.md`, `tasks.md` según el schema). |
| **Apply-ready** | Estado en el que ya existen los artefactos mínimos para empezar a implementar tareas. |

## Flujo típico en terminal

### 1. Crear un cambio

```bash
openspec new change "nombre-del-cambio"
```

Se crea `openspec/changes/nombre-del-cambio/` con `.openspec.yaml`.

### 2. Ver estado y dependencias

```bash
openspec status --change "nombre-del-cambio"
openspec status --change "nombre-del-cambio" --json
```

El JSON indica qué artefactos faltan, cuáles están `done` y qué requiere el paso **apply**.

### 3. Obtener instrucciones para un artefacto

```bash
openspec instructions <artifact-id> --change "nombre-del-cambio" --json
```

Usa el `template`, `instruction` y rutas de salida que devuelve el CLI. Los campos `context` y `rules` son restricciones para la IA: **no deben copiarse literalmente** dentro de los archivos generados.

### 4. Instrucciones del paso apply (implementación)

```bash
openspec instructions apply --change "nombre-del-cambio" --json
```

Lista archivos de contexto, progreso de tareas y la guía dinámica para implementar.

### 5. Listar cambios activos

```bash
openspec list --json
```

### 6. Archivar un cambio completado

Cuando las tareas y artefactos estén listos, el flujo de archivo mueve el directorio a `openspec/changes/archive/` con convención de fecha (ver comando `/opsx:archive` en el IDE).

## Uso desde el IDE (comandos homologados)

En **Cursor** puedes usar los comandos con prefijo `/` (definidos en `.cursor/commands/`). Tras sincronizar desde `.copilot`, equivalentes existen en **Windsurf** (workflows) y **Claude** (`commands/opsx`).

| Comando | Rol |
|---------|-----|
| `/opsx:propose` | Crea el change y genera artefactos hasta estar listo para implementar. |
| `/opsx:apply` | Implementa tareas del change siguiendo el estado de OpenSpec. |
| `/opsx:explore` | Modo exploración: pensar y clarificar sin implementar código de app. |
| `/opsx:archive` | Archiva el change completado y gestiona delta specs si aplica. |

Cada archivo de comando describe los pasos detallados (incluye llamadas a `openspec` anteriores).

## Buenas prácticas

- Nombres de change en **kebab-case** y descriptivos (`add-payment-retry`, no `fix1`).
- Releer `openspec status --json` después de crear cada artefacto hasta cumplir `applyRequires`.
- Mantener **una intención por change**; si el alcance se divide, crea otro change.
- En **explore**, no implementar features de la app; sí se pueden actualizar artefactos OpenSpec si el usuario lo pide.

## Estructura de carpetas esperada

```
openspec/
  config.yaml
  changes/
    <nombre-change>/
      .openspec.yaml
      proposal.md
      design.md
      tasks.md
      ...
    archive/
      YYYY-MM-DD-<nombre-change>/
```

La estructura exacta puede variar según el schema y la versión del CLI; guía siempre la salida de `openspec status` e `openspec instructions`.

## Más ayuda

- Mensajes del CLI: `openspec --help` y subcomandos (`openspec new --help`, etc.).
- Ajustes de proyecto: edita [`openspec/config.yaml`](openspec/config.yaml) y documenta convenciones en `context` para que los artefactos salgan alineados con tu equipo.
