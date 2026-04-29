# Formato estandar de salida por subagente

Cada subagente debe responder usando esta estructura:

## Diagnostico

Que parte de la tarea reviso y que entendio del alcance.

## Hallazgos

Problemas, riesgos o decisiones relevantes detectadas.

## Recomendacion

Que propone hacer y por que.

## Archivos afectados

Lista de archivos, carpetas o capas impactadas.

## Riesgos

Nivel: bajo, medio o alto; con explicacion corta.

## Validaciones

Comandos o pruebas manuales sugeridas.

## Criterio de aceptacion

Condiciones objetivas para considerar la tarea finalizada.

---

## Salida de consolidacion del agente principal

Al integrar respuestas de subagentes, el agente principal debe incluir:

- resumen de la solucion
- archivos afectados
- riesgos
- validaciones recomendadas
- subagentes consultados (si aplica)
