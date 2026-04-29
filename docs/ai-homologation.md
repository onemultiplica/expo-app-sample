# Homologación de copilotos

Este workspace usa `.copilot` como fuente de verdad para mantener alineados:

- `.cursor`
- `.windsurf`
- `.claude`

## Estructura fuente de verdad

- `.copilot/rules`
- `.copilot/skills`
- `.copilot/commands`
- `.copilot/subagents`
- `.copilot/templates`

## Flujo diario

1. Crear o editar artefactos en `.copilot`.
2. Ejecutar:
   ```bash
   npm run sync:ai
   ```
3. Verificar drift:
   ```bash
   npm run sync:ai:check
   ```
4. Si hay drift, ajustar en `.copilot` y repetir.

## Bootstrap inicial desde `.cursor`

Si necesitas reconstruir baseline de `.copilot` desde `.cursor`:

```bash
node scripts/sync-ai-copilots.mjs --bootstrap-from-cursor
```

## Convenciones importantes

- Commands:
  - Fuente: `.copilot/commands/opsx-*.md`
  - Claude destino: `.claude/commands/opsx/*.md` sin prefijo `opsx-`
- Skills: se replican por carpeta con el mismo nombre.
- Rules y subagents: replicación directa por archivo.

## Troubleshooting

- **Error en `sync:ai:check` (drift detectado)**  
  Ejecuta `npm run sync:ai` y vuelve a correr `npm run sync:ai:check`.

- **Cambios manuales en destino**  
  No editar destinos directamente; mover esos cambios a `.copilot` y volver a sincronizar.

- **Archivo no aparece en un proveedor**  
  Confirmar que existe en `.copilot` y que la extensión es soportada (`.md` o `.mdc` según tipo).
