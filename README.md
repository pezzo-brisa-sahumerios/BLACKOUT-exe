# BLACKOUT.exe

Escape room 3D de terror y supervivencia informática construido con JavaScript y Three.js. Explora una instalación aislada, investiga ransomware, un troyano y un gusano, reúne pruebas y toma decisiones de contención mientras criaturas originales acechan los sectores.

## Ejecutar

Requiere conexión a internet para descargar Three.js desde jsDelivr. No necesita instalación de dependencias ni compilación.

```bash
python3 -m http.server 8080
```

Abre `http://localhost:8080` (o usa Live Server en VS Code). También puedes descargar el ZIP desde la pestaña **Code → Download ZIP** del repositorio.

## Controles

- **WASD / flechas:** movimiento; **ratón:** mirar (clic en el juego para capturar el cursor).
- **E:** interactuar; **I:** inventario; **L:** registro de evidencias; **Shift:** correr; **Esc:** pausar/liberar cursor.
- En pantallas táctiles: joystick, botón de mirada y botón E.

## Partida

1. Elige dificultad en el menú.
2. Explora el HUB y entra a cualquiera de los tres sectores; reúne pistas interactuando con objetos brillantes.
3. Analiza el terminal del sector. La cantidad de evidencias necesarias y el costo del error dependen de la dificultad.
4. Contén las tres amenazas en cualquier orden y regresa al HUB para alcanzar la salida.

La partida conserva el progreso entre sectores durante la sesión. Si la infección llega al máximo, se reinicia la sala actual y se mantienen los sectores ya contenidos.

## Compatibilidad

Navegador moderno con WebGL 2 y conexión para cargar Three.js. En escritorio se recomienda Chrome, Firefox o Edge actualizado. Los controles táctiles están disponibles en móviles compatibles.

Proyecto distribuido bajo licencia MIT.
