# BLACKOUT.exe

Escape room 3D de terror y supervivencia informática construido con JavaScript y Three.js. Investiga tres incidentes de malware en primera persona, reúne evidencias y contiene las amenazas que acechan en una instalación 3D conectada.

## Ejecutar

Necesitas un navegador moderno con WebGL y conexión para descargar Three.js y las fuentes web. No requiere instalar paquetes.

```bash
python3 -m http.server 8080
```

Abre `http://localhost:8080` o usa Live Server en VS Code.

## Controles

- **WASD / flechas:** movimiento; **ratón:** mirar (clic para capturar cursor).
- **E:** interactuar; **I:** inventario; **L:** evidencias; **Shift:** correr; **Esc:** pausa.
- Móvil: joystick, botón de mirada y acción táctil **E**.

## Cómo jugar

Elige dificultad; el sector seleccionado se inicia automáticamente. Explora el HUB y recorre los pasillos hacia ransomware, troyano y gusano, en cualquier orden. Mira objetos y usa E para leer notas, recoger evidencias, abrir cajones o analizar terminales. Las pistas y decisiones afectan la infección. Contén las tres amenazas y vuelve a la salida del HUB.

La dificultad altera iluminación, evidencias requeridas, presión temporal y penalización por errores. En fácil no hay cuenta atrás; normal y difícil aplican presión. El progreso de la sesión se conserva en almacenamiento local; reiniciar una sala no borra los sectores contenidos.

## ZIP

Descarga el código desde **Code → Download ZIP** en GitHub. Para obtener la rama de expansión directamente:

`https://github.com/pezzo-brisa-sahumerios/BLACKOUT-exe/archive/refs/heads/feature/blackout-escape-room-expansion.zip`

Proyecto distribuido bajo licencia MIT.
