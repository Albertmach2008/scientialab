# ScientiaLab | Ciencia en Ecuador

Portal de divulgación científica estático, desarrollado con HTML, CSS y JavaScript. No requiere instalación ni dependencias.

## Publicar en GitHub Pages
1. Crear un repositorio público, por ejemplo `scientialab`.
2. Subir los cuatro archivos a la raíz del repositorio (no dentro de una carpeta adicional).
3. En Settings → Pages, seleccionar Deploy from a branch, rama `main` y carpeta `/ (root)`.
4. Guardar y consultar la URL publicada por GitHub Pages.

## Archivos
- `index.html`: estructura de la web.
- `index.css`: estilos y diseño adaptable.
- `index.js`: publicaciones, buscador, filtros y vista previa.
- `README.md`: instrucciones.

## Agregar publicaciones
Editar la lista `const papers` al inicio de `index.js`. Los tres registros iniciales son ejemplos ficticios; sustituirlos por artículos reales.

```javascript
{titulo:"Título del paper", autores:"A. Apellido, B. Apellido", revista:"Nombre de la revista", anio:2026, categoria:"Ecología", descripcion:"Resumen de la investigación", imagen:"imagenes/paper01.jpg", doi:"https://doi.org/TU_DOI", pdf:"papers/paper01.pdf", ejemplo:false},
```

Crear las carpetas `imagenes` y `papers` en el repositorio al subir sus respectivos archivos. Usar rutas relativas y respetar mayúsculas y minúsculas. Se pueden dejar los campos `imagen`, `doi` o `pdf` vacíos si no están disponibles. Sin imagen se muestra una ilustración genérica; sin PDF se muestra la ficha gráfica. No se extraen automáticamente imágenes o metadatos desde el DOI. Algunos servidores bloquean la visualización de PDF incrustados. Compartir únicamente materiales autorizados.

## Prueba local
Abrir `index.html` en un navegador con los archivos CSS y JS en la misma carpeta.
