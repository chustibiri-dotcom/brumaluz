#!/usr/bin/env python3
"""Ejecútalo después de cambiar cualquier archivo del juego: python3 herramientas/prepara.py

Escribe en sw.js la lista de archivos con su huella, para que las tabletas que ya tienen el juego guardado
se bajen lo nuevo, y en textos.js lo que pesa cada archivo, para la barra de carga.
"""
import hashlib
import json
import os
import re

os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))

medios = sorted(f'{d}/{f}' for d in ('a', 'v', 'i') for f in os.listdir(d))
casco = ['index.html', 'estilo.css', 'piezas.js', 'textos.js', 'ambiente.js', 'juego.js'] + sorted(
    f'letras/{f}' for f in os.listdir('letras') if f.endswith('.woff2'))


def cambia(ruta, patron, nuevo):
    with open(ruta, encoding='utf-8') as f:
        s = f.read()
    s, n = re.subn(patron, lambda _: nuevo, s, count=1, flags=re.S)
    assert n == 1, f'no encuentro la lista en {ruta}'
    with open(ruta, 'w', encoding='utf-8') as f:
        f.write(s)


# primero los pesos, porque cambian textos.js y con él su huella
cambia('textos.js', r'const PESO = \{.*?\};',
       'const PESO = {\n' + ',\n'.join(f'  "{r}": {os.path.getsize(r)}' for r in medios) + '\n};')

huellas = {r: hashlib.sha256(open(r, 'rb').read()).hexdigest()[:10] for r in casco + medios}
cambia('sw.js', r'const FICHEROS = \{.*?\};',
       'const FICHEROS = {\n' + ',\n'.join(f'  {json.dumps(r)}: "{h}"' for r, h in huellas.items()) + '\n};')

print(len(huellas), 'archivos,', round(sum(os.path.getsize(r) for r in huellas) / 1e6, 1), 'MB')
