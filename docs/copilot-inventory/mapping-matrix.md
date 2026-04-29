# Matriz de mapeo `.cursor` -> `.copilot` -> destinos

## Skills

| Cursor origen | Fuente de verdad | Cursor destino | Windsurf destino | Claude destino |
|---|---|---|---|---|
| `.cursor/skills/<skill>/SKILL.md` | `.copilot/skills/<skill>/SKILL.md` | `.cursor/skills/<skill>/SKILL.md` | `.windsurf/skills/<skill>/SKILL.md` | `.claude/skills/<skill>/SKILL.md` |

## Commands / Workflows

| Cursor origen | Fuente de verdad | Cursor destino | Windsurf destino | Claude destino |
|---|---|---|---|---|
| `.cursor/commands/<name>.md` | `.copilot/commands/<name>.md` | `.cursor/commands/<name>.md` | `.windsurf/workflows/<name>.md` | `.claude/commands/opsx/<claude-name>.md` |

Regla `claude-name`:
- si `<name>` empieza con `opsx-`, se elimina el prefijo (ej: `opsx-propose` -> `propose`)
- en otro caso se conserva el nombre original

## Rules

| Cursor origen | Fuente de verdad | Cursor destino | Windsurf destino | Claude destino |
|---|---|---|---|---|
| `.cursor/rules/*.mdc` | `.copilot/rules/*.mdc` | `.cursor/rules/*.mdc` | `.windsurf/rules/*.mdc` | `.claude/rules/*.mdc` |

## Subagents

| Cursor origen | Fuente de verdad | Cursor destino | Windsurf destino | Claude destino |
|---|---|---|---|---|
| `.cursor/subagents/*.md` | `.copilot/subagents/*.md` | `.cursor/subagents/*.md` | `.windsurf/subagents/*.md` | `.claude/subagents/*.md` |

## Política de bootstrap inicial

1. Inventariar contenido en `.cursor`.
2. Copiar a `.copilot` (normalizado) como baseline.
3. Sincronizar desde `.copilot` a los 3 destinos.
4. Validar drift con modo check.
