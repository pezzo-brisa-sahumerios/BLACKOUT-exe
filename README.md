# BLACKOUT.exe

Juego de terror educativo en primera persona creado con Three.js. Esta versión está publicada en la rama principal (`main`).

## Ejecutar

Inicia un servidor local desde esta carpeta:

```bash
python3 -m http.server 8080
```

Abre `http://localhost:8080` en Opera/Chrome/Firefox. Requiere WebGL y conexión para cargar Three.js desde jsDelivr.

## Controles

- WASD o flechas: moverse; ratón: mirar; E: interactuar.
- I: inventario; L: evidencias; Shift: correr; Esc: pausar.
- Móvil: joystick, MIRAR y E.

## Inicio y juego

`Iniciar partida` abre la selección de dificultad. Selecciona una opción y pulsa `Comenzar partida`; luego `Entrar` para comenzar. Recorre el HUB, interactúa con las puertas de Ransomware, Troyano y Gusano, reúne pruebas mirando los objetos y pulsando E, consulta al Archivist y usa el terminal de cada sala. Contén las tres amenazas y camina hacia la salida del HUB.

Las salas tienen arte procedural 3D e iluminación clara con estética de emergencia. Las dificultades cambian iluminación, pruebas necesarias, tiempo y agresividad de la amenaza. En fácil no hay temporizador.
