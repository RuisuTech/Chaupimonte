# Chaupimonte — Café de Especialidad

Sitio web de una sola página para **Chaupimonte**, café de especialidad originario de las montañas de Oxapampa (1,850 m.s.n.m.), con tienda en Miraflores, Lima.

![logo](img/Logo.png)

## Contenido

- [Descripción](#descripción)
- [Tecnologías](#tecnologías)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Características](#características)
- [Cómo ejecutarlo](#cómo-ejecutarlo)
- [Estructura de archivos](#estructura-de-archivos)

## Descripción

Web estática y responsiva que presenta la marca Chaupimonte: su historia, los productos de café (presentaciones 250g, 500g y 1kg; en grano o molido, con tuestes ligero, medio u oscuro), el servicio de tostado artesanal, una galería y la ubicación de la tienda con horarios y mapa integrado.

## Tecnologías

- **HTML5** semántico y accesible (ARIA, roles y atributos `aria-*`).
- **CSS3** puro (`style.css`) con diseño responsivo y animaciones.
- **JavaScript** vanilla (`script.js`) sin dependencias externas.
- **JSON-LD** para datos estructurados (SEO / Open Graph).

## Características

- Menú de navegación móvil con control de acceso (abrir/cerrar, tecla `Escape`).
- Desplazamiento suave hacia las anclas de la página.
- Carrusel de productos con puntos de navegación, autoplay, controles, soporte *hover* y gestos *touch/swipe*.
- Galería de imágenes en grilla.
- Header con sombra dinámica al hacer scroll.
- Animaciones de entrada al hacer scroll mediante `IntersectionObserver`.
- Mapa de Google Maps embebido con horarios de atención.
- Enlaces a redes sociales (Facebook, Instagram) y contacto por WhatsApp.

## Cómo ejecutar

No requiere dependencias ni build. Abre el archivo directamente en tu navegador:

```
index.html
```

O sirve la carpeta con un servidor local (por ejemplo, extensiones de VS Code como *Live Server*).

## Estructura de archivos

```
/
├── index.html      # Estructura y contenido de la página
├── style.css       # Estilos, layout y responsividad
├── script.js       # Interactividad (menú, carrusel, scroll, animaciones)
├── img/            # Imágenes, logos e iconos de la página
└── README.md
```

---

Chaupimonte © 2025. Todos los derechos reservados.