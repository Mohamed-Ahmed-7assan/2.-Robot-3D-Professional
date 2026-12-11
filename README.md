# ROBOT X — 3D Robot Simulation

A professional interactive Computer Graphics project built with HTML, CSS, JavaScript, Three.js and WebGL.

## Features
- 3D humanoid robot built from geometric primitives.
- Independent head, arm, elbow and leg controls.
- Walk / Stop animation with adjustable speed.
- Translation, Rotation and Scaling controls.
- Orbit camera, front view, side view and camera reset.
- Reset all robot controls to the initial pose.
- Responsive control interface.

## Requirements
- Ubuntu, Windows or macOS.
- Google Chrome or Firefox.
- Internet connection on first run (Three.js and Google Fonts are loaded from CDNs).

## Run on Ubuntu
Open a terminal inside this folder and run:

```bash
python3 -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

Stop the server with `Ctrl + C`.

> Do not open `index.html` by double-clicking it. ES modules work reliably when served through a local web server.

## Project files
- `index.html` — page structure and controls.
- `style.css` — responsive professional interface.
- `script.js` — 3D scene, robot geometry, joints, transformations and animation.

## Computer Graphics concepts
- **Translation:** changes the robot position on the X axis.
- **Rotation:** rotates the robot around the Y axis and each articulated joint around its pivot.
- **Scaling:** changes the complete robot size.
- **Hierarchical modeling:** child parts inherit parent transformations (for example, forearm follows the upper arm).
- **Animation:** a time-based sine function creates alternating leg and arm movement.
- **WebGL / Meshes:** Three.js creates 3D meshes from geometry; a cube's six faces are triangulated by the renderer.

## Notes
The project uses Three.js as a high-level WebGL library. The scene and objects use 3D transformation matrices internally. The source code is separated into HTML, CSS and JavaScript for easier explanation and modification.
