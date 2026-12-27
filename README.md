# Flota Control

Aplicación web para organizar solicitudes de transporte y operaciones de una flota. Está construida con HTML, CSS y JavaScript, sin dependencias externas.

## Ejecutar localmente

1. Descarga y extrae los archivos del proyecto.
2. Abre `index.html` en Chrome o Edge. También puedes abrir la carpeta en VS Code y usar Live Server.
3. El tema oscuro está activo inicialmente. Usa el botón de sol/luna en la barra superior para cambiar entre oscuro y claro.

No requiere instalar paquetes, configurar una API ni ingresar claves.

## Funciones

- Crear, editar, buscar y filtrar solicitudes de transporte.
- Aprobar, rechazar, cancelar y reprogramar solicitudes mediante estados.
- Administrar vehículos y conductores.
- Crear asignaciones con validaciones de capacidad y disponibilidad.
- Iniciar y cerrar rutas; registrar fallas e incidentes.
- Crear órdenes de mantenimiento y registrar documentos con vencimiento.
- Consultar alertas, resumen y reportes.
- Exportar listados CSV y descargar un respaldo JSON.
- Registrar anotaciones de contingencia.

## Arquitectura

- `index.html`: estructura y navegación.
- `styles.css`: estilos adaptables y temas claro/oscuro.
- `data.js`: datos iniciales ficticios.
- `app.js`: interfaz, validaciones, reglas y persistencia.
- `ARQUITECTURA.md`: entidades y flujo de datos.

## Datos

La aplicación persiste con IndexedDB en el navegador actual. Los datos no se sincronizan entre navegadores, equipos o personas. Al publicar los archivos como sitio estático en GitHub Pages o Vercel, cada visitante tendrá su propia base local; para compartir registros se necesitaría un backend.

Los registros precargados son de ejemplo. Antes de utilizar este prototipo en una operación real, valida sus reglas y agrega autenticación y servicios compartidos según corresponda.

## Subir a GitHub

Extrae el ZIP dentro de la carpeta del repositorio y deja `index.html`, `styles.css`, `data.js`, `app.js`, `README.md` y `ARQUITECTURA.md` en la raíz. Luego revisa `git status`, agrega esos archivos y crea el commit desde GitHub Desktop o Git.
