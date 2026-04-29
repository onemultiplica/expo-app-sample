---
name: git-agent-commit
description: Analiza cambios de git, redacta un mensaje profesional estructurado y crea un commit con todos los cambios firmando con git user.name. Usar cuando el usuario pida commitear cambios con calidad editorial y trazabilidad técnica.
---

# Git Agent Commit

## Objetivo

Crear commits de alta calidad con análisis previo de cambios, mensaje profesional bien estructurado y autoría firmada con el nombre configurado en git.

## Flujo obligatorio

1. Revisar estado de cambios:
   - `git status --porcelain`
   - `git diff`
   - `git diff --staged`
   - `git log -n 10 --oneline`
2. Clasificar la naturaleza del cambio:
   - feature, fix, refactor, docs, test, chore
3. Redactar mensaje profesional:
   - `Título` (línea inicial, concreta y orientada a resultado)
   - `Resumen` (por qué se hace el cambio)
   - `Detalles técnicos` (qué se tocó y cómo)
   - `Riesgos/impacto` (compatibilidad, efectos colaterales, migraciones)
4. Validar autoría:
   - `git config user.name` debe existir y no estar vacío
5. Staging completo:
   - `git add -A`
6. Commit final usando el mensaje generado.

## Plantilla de mensaje

Usar esta estructura:

```text
<Título profesional del cambio>

Resumen:
- <Motivación principal>
- <Resultado esperado>

Detalles técnicos:
- <Archivo/área 1>: <cambio>
- <Archivo/área 2>: <cambio>

Riesgos/impacto:
- <Impacto en runtime, compatibilidad o deuda>
- <Notas de validación o seguimiento>

Made-with: {git.username}
```

## Guardrails

- No incluir secretos en commits (`.env`, tokens, credenciales).
- No usar `--amend` salvo pedido explícito del usuario.
- Si `git user.name` no existe, abortar e informar bloqueo.
- Mostrar previsualización del mensaje antes de ejecutar commit.
- Si no hay cambios, no crear commit vacío.
