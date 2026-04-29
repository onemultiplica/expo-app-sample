# Inventario inicial desde `.cursor`

Fecha: 2026-04-29

## Resumen

- Rules: 0
- Skills: 4
- Commands: 4
- Subagents: 0

## Skills

| Nombre | Ruta origen | Estado | Nota |
|---|---|---|---|
| openspec-propose | `.cursor/skills/openspec-propose/SKILL.md` | activo | Sin conflictos detectados |
| openspec-archive-change | `.cursor/skills/openspec-archive-change/SKILL.md` | activo | Sin conflictos detectados |
| openspec-apply-change | `.cursor/skills/openspec-apply-change/SKILL.md` | activo | Sin conflictos detectados |
| openspec-explore | `.cursor/skills/openspec-explore/SKILL.md` | activo | Sin conflictos detectados |

## Commands

| Nombre | Ruta origen | Estado | Nota |
|---|---|---|---|
| opsx-propose | `.cursor/commands/opsx-propose.md` | activo | En Claude se mapea a `propose.md` en `commands/opsx` |
| opsx-archive | `.cursor/commands/opsx-archive.md` | activo | En Claude se mapea a `archive.md` en `commands/opsx` |
| opsx-apply | `.cursor/commands/opsx-apply.md` | activo | En Claude se mapea a `apply.md` en `commands/opsx` |
| opsx-explore | `.cursor/commands/opsx-explore.md` | activo | En Claude se mapea a `explore.md` en `commands/opsx` |

## Rules

No se detectaron rules preexistentes en `.cursor/rules`.

## Subagents

No se detectaron definiciones de subagentes en `.cursor`.

## Conflictos y acciones

- No hay nombres duplicados.
- Existe diferencia de convención para commands entre proveedores (prefijo `opsx-` vs carpeta `opsx`).
- La migración inicial se ejecuta desde `.cursor` hacia `.copilot` usando bootstrap automatizado.
