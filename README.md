# BLACKOUT.exe

Escape room 3D de terror y supervivencia informática construido con JavaScript y Three.js. Investiga tres incidentes de malware en primera persona, reúne evidencias y contiene las amenazas que acechan en una instalación 3D conectada.

## Ejecutar

Sirve los archivos con Python o abre el proyecto con Live Server. Three.js y las fuentes requieren conexión a Internet.

```bash
python3 -m http.server 8080
```

Visita `http://localhost:8080`.

## Controles

- **WASD / flechas:** moverse; **ratón:** mirar (clic en el mundo para capturar el cursor).
- **E:** interactuar; **I:** inventario; **L:** evidencias; **Shift:** correr; **Esc:** pausar/liberar cursor.
- Móvil: joystick, zona de mirada y acción táctil **E**.

En menú, **Iniciar partida** abre el selector; selecciona una dificultad y pulsa **Comenzar partida**. Los botones de audio y controles funcionan también antes de empezar. En el juego, camina por los corredores del HUB para acceder a las tres salas, reúne evidencias y activa los terminales. Vuelve al HUB después de contener las amenazas.

La dificultad altera iluminación, evidencias necesarias, presión temporal y penalización por errores. En fácil no hay cuenta atrás; normal y difícil aplican presión. El juego es una simulación educativa: no accede a archivos reales ni ejecuta malware.

La ilustración de portada `assets/blackout-hero.svg` recrea la composición roja de la referencia con arte vectorial local para que no dependa de un alojamiento externo.

## ZIP

Descarga el código desde **Code → Download ZIP** en GitHub. Rama de expansión:

`https://github.com/pezzo-brisa-sahumerios/BLACKOUT-exe/archive/refs/heads/feature/blackout-escape-room-expansion.zip`

Proyecto distribuido bajo licencia MIT.
