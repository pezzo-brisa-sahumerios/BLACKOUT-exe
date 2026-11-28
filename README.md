# BLACKOUT.exe

Escape room de terror en primera persona, creado con JavaScript y Three.js. Cada incidente tiene una sala con arquitectura, luz, color, registros y una criatura propios. Investiga y contiene ransomware, troyano y gusano; sus respuestas son simulaciones educativas y no ejecutan malware ni acceden a archivos reales.

## Ejecutar

Sirve la carpeta desde un servidor local (Three.js se carga desde jsDelivr):

```bash
python3 -m http.server 8080
```

Abre `http://localhost:8080`.

## Controles

- WASD/flechas: moverse; ratón: mirar; E: interactuar.
- I: inventario; L: evidencias; Shift: correr; Esc: pausa.
- Móvil: joystick, botón MIRAR y botón E.

En el menú, **Iniciar partida** abre el selector de dificultad. Elige una opción y pulsa **Comenzar partida**. Explora el HUB, atraviesa sus pasillos y accede a las salas en cualquier orden. Registra evidencias, consulta al Archivist y analiza el terminal de cada sala. Normal y difícil incluyen un temporizador; la persecución es ocasional y controlada, no continua. Contén las tres amenazas y camina hasta la salida para activar el final.

La portada utiliza el arte vectorial local `assets/blackout-hero.svg`. Puedes obtener el proyecto en GitHub con **Code → Download ZIP** o descargar directamente la rama `feature/blackout-escape-room-expansion`.
