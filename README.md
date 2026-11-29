# BLACKOUT.exe

Escape room 3D de terror educativo en primera persona, creado con JavaScript y Three.js. Investiga tres incidentes de malware en habitaciones conectadas, reúne evidencias y responde antes de que aumente la infección.

## Ejecutar

Requiere navegador compatible con WebGL y conexión a internet para cargar Three.js desde jsDelivr. No requiere instalar paquetes.

```bash
python3 -m http.server 8080
```

Abre `http://localhost:8080`.

## Controles

- **WASD / flechas:** moverse; **ratón:** mirar (clic para capturar el cursor).
- **E:** interactuar; **I:** inventario; **L:** evidencias; **Shift:** correr; **Esc:** pausar.
- Móvil: joystick, zona de mirada y botón **E**.

## Partida

1. Elige dificultad y pulsa **Comenzar partida**; después pulsa **Entrar**.
2. En el HUB, interactúa con una puerta para visitar cualquier sala. Los sectores se pueden resolver en cualquier orden.
3. Mira los objetos y pulsa **E** para recoger pruebas. El terminal solo permite contener la amenaza con la evidencia necesaria según la dificultad.
4. Consulta al Archivist desde el HUB. Los errores aumentan la infección; al completar los tres sectores, vuelve al HUB y usa la salida.

El progreso de la sesión puede reanudarse con **Continuar partida** desde el mismo navegador. Las dificultades cambian iluminación, pruebas necesarias, penalización, temporizador y frecuencia de amenazas. La simulación es educativa: no toca archivos reales ni ejecuta malware.

## Tecnología y límites

JavaScript ES modules, Three.js 0.160 y WebAudio procedural; sin pipeline de compilación. Los escenarios, props y criaturas son geometría procedural, no assets de captura de movimiento. El rendimiento y WebGL dependen del navegador y del equipo. No se debe considerar validado en Opera hasta ejecutar allí el recorrido completo.
