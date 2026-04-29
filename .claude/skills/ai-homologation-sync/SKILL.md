---
name: ai-homologation-sync
description: Synchronize copilot artifacts from .copilot to .cursor, .windsurf, and .claude with drift checks. Use when creating or updating rules, skills, commands/workflows, or subagents.
---

# AI Homologation Sync

## Objetivo

Mantener `.copilot` como fuente de verdad y sincronizar cambios a:

- `.cursor`
- `.windsurf`
- `.claude`

## Flujo operativo

1. Identificar el tipo de artefacto a cambiar (`rules`, `skills`, `commands`, `subagents`).
2. Crear o editar primero en `.copilot`.
3. Ejecutar sincronización:
   ```bash
   npm run sync:ai
   ```
4. Ejecutar validación de drift:
   ```bash
   npm run sync:ai:check
   ```
5. Si hay drift, corregir desde `.copilot` y repetir sync/check.
6. Reportar:
   - artefactos tocados
   - destinos actualizados
   - riesgos o faltantes

## Guardrails

- No editar manualmente destinos si existe equivalente en `.copilot`.
- Para bootstrap inicial desde `.cursor`, usar:
  ```bash
  node scripts/sync-ai-copilots.mjs --bootstrap-from-cursor
  ```
- Para Claude commands, respetar mapeo `opsx-<name>.md` -> `commands/opsx/<name>.md`.
