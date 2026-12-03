# Grupo Setex — Página de Inicio (v11)

## Efectos aplicados e integrados
1. **Apertura de Hero con expansión de marco (`Clip-Path / Scale Reveal`):** Al cargar la página, el vídeo principal nace dentro de un marco ligeramente contraído con esquinas redondeadas (`inset(3.5% 4% round 28px)`) y se expande suavemente hasta ocupar todo el ancho panorámico mientras el vídeo ajusta su escala y entran los textos.
2. **Revelación de titulares por máscara (`Masked Line Reveal`):** Los titulares `H1` y `H2` emergen línea por línea desde contenedores `overflow: hidden`.
3. **Resaltado progresivo de texto al hacer scroll (`Scrub Text Opacity`):** El párrafo manifiesto parte de `opacity: 0.2` y gana contraste hasta negro sólido (`#0F172A`) palabra por palabra conforme se hace scroll.
4. **Sección anclada / sincronizada al scroll (`Pinned Scroll / Sticky Stage`):** La sección de soluciones se fija temporalmente en pantalla y cada avance del scroll actualiza el texto, las etiquetas, el contador (`01 / 05`) y la imagen con transiciones de escala y opacidad.
5. **Micro-interacciones en botones cápsula e iconos (`Hover Pill & Magnetic Arrow`):** Botones en forma de píldora con efecto magnético sutil, desplazamiento lateral de flecha lineal (+10 %) y acabados translúcidos *glassmorphism*.
6. **Contadores numéricos y desplazamiento inercial (`Lenis Smooth Scroll + Count-Up`):** Scroll suave sincronizado con `GSAP ScrollTrigger` y métricas animadas desde cero hasta su valor final.
