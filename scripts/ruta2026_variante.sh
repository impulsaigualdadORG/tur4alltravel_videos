#!/bin/sh
# Cambia la versión activa del reel Ruta 2026: sh scripts/ruta2026_variante.sh meses|territorio
sed -i "s/^export const VARIANTE: Variante = '.*';/export const VARIANTE: Variante = '$1';/" src/ruta2026/variante.ts
grep "^export const VARIANTE" src/ruta2026/variante.ts
