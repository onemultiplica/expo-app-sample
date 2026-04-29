---
name: /git-agent-commit
id: git-agent-commit
category: Git
description: Analiza cambios, genera mensaje profesional estructurado y crea commit firmado con git user.name
---

Ejecuta el flujo de commit profesional usando el skill `git-agent-commit`.

**Input opcional**: contexto de intención del commit (ej: "release de arquitectura", "fix crítico de auth").

## Pasos

1. Verificar repositorio y autoría:
   - Confirmar que estamos dentro de un repo git.
   - Obtener `git config user.name` y usarlo como `{git.username}`.
   - Si no existe `user.name`, abortar con instrucción clara.

2. Analizar cambios:
   - `git status --porcelain`
   - `git diff`
   - `git diff --staged`
   - `git log -n 10 --oneline`
   - Si no hay cambios, informar y terminar sin commit.

3. Clasificar cambios:
   - feature, fix, refactor, docs, test, chore
   - detectar áreas impactadas (archivos y carpetas principales)

4. Redactar mensaje profesional con estructura:
   - `Título`
   - `Resumen`
   - `Detalles técnicos`
   - `Riesgos/impacto`
   - `Made-with: {git.username}`

5. Mostrar previsualización del mensaje y luego ejecutar:
   - `git add -A`
   - `git commit -m "<mensaje completo>"`

6. Reportar resultado:
   - hash del commit
   - archivos incluidos
   - resumen final

## Guardrails

- No commitear secretos o credenciales.
- No usar `--amend` salvo petición explícita.
- No crear commit vacío.
