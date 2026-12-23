<div align="center">

# 🐟 Pescadería Rasganorte 🐟

### ⚔️ Escuela de raid de **WoW Forever** ⚔️

*Aprende las mecánicas de los jefes jugando, con una raid de nuggets de pollo* 🍗

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Dependencias](https://img.shields.io/badge/dependencias-0-2ea44f?style=for-the-badge)

</div>

---

## 🗺️ Raids

| Raid | Jugadores | Jefes | Ambientación |
|:--|:-:|:-:|:--|
| 🔮 **Barrow Deeps** | 10 | 8 + 1 oculto | Hielo, arañas, cristales, hongos y prisión |
| 🌿 **Hyjal Summit** | 20 | 13 | Cumbre, laberinto, niebla, agua, nieve y raíces |
| 🔥 **Onyxia** | 40 | 1 | Cueva de lava y huevos |

## 🎮 Cómo se juega

1. Elige **raid**, **jefe** y **rol**.
2. Lee la ficha de mecánicas.
3. Pulsa **¡Al combate!** y baja la vida del jefe a cero.

| Control | Acción |
|:--|:--|
| <kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd> | Moverte |
| 🖱️ Clic | Atacar |
| 🖱️ Clic en el jefe | Provocar (tanque) o interrumpir (DPS) |
| 🖱️ Clic en un aliado | Curar o disipar (sanador) |
| <kbd>Esc</kbd> o botón <kbd>II</kbd> | Pausa: continuar, reiniciar o salir |

> 📱 En móvil, arrastra sobre el suelo para moverte.

## ❄️ Chillhowl, combate detallado

| Mecánica | Qué hacer |
|:--|:--|
| **Rime Slam** | Relevo de tanques y cura al tanque |
| **Snowlder Toss** | Esperar a que se fije la marca y salir |
| **Stalagmite Upheaval** | Separarse 5 m |
| **Frigid Squall + Blizzard** | Terminar a más de 20 m del jefe |
| **Charco de hielo** | No pisarlo y mover al jefe |

Los demás jefes usan un motor común de mecánicas.

## 🧱 Estructura del proyecto

```text
pescaderia-rasganorte/
├── index.html
├── css/          # estilos.css, juego.css (pantallas)
└── js/
    ├── datos/       # jefes.js, mecanicas.js
    ├── render/      # nuggets.js, arenas.js
    ├── ui/          # menu.js
    ├── combate/     # motor.js
    ├── practica/    # basico.js
    └── main.js      # punto de entrada
```

```mermaid
flowchart LR
    D[📚 Datos] --> U[🧭 Menú]
    D --> C[⚔️ Combate]
    R[🎨 Render] --> U
    R --> C
    U --> C
```

## 🚀 Ejecutar y publicar

- **En local:** abre `index.html` en el navegador.
- **GitHub Pages:** *Settings → Pages → Deploy from a branch → `main` / `(root)`*.
- Dirección prevista: <https://angeldona.github.io/pescaderia-rasganorte/>

## 🛠️ Pendiente

- [ ] Patrón *Strategy*: un archivo por comportamiento de jefe
- [ ] Combates detallados para el resto de jefes
- [ ] Revisar las partidas en pantalla y ajustar la dificultad

## 📜 Fuentes y avisos

Las mecánicas salen de guías de aficionados (wowbuildsforever.com y method.gg) consultadas en diciembre de 2026. Algunos jefes aún no tienen tácticas probadas y sus consejos son deducciones. Las arenas son interpretaciones.

Proyecto de aficionados, sin relación con Blizzard Entertainment.
