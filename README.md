# Mi Entreno

App web para registrar gimnasio, fútbol, HIIT, calistenia y movilidad, con alternativas cuando una máquina está ocupada.
Funciona sin conexión y se puede instalar en el celular como una app.

## Novedades (v5)

- **🔥 Calorías**: perfil (peso, altura, edad, sexo, actividad, objetivo), meta diaria que sube los días que entrenas, registro de comidas y proteína, gráfica de peso con tendencia. Al terminar una sesión puedes anotar las calorías de tu reloj.
- **Progresión**: 1RM estimado, aviso de récords al guardar y sugerencia de semana de descarga.
- **📤 Compartir rutina**: desde *Rutinas* → *Compartir por WhatsApp*. Quien abre el enlace puede guardarla con un toque.
- **Pliometría**: nuevo grupo de ejercicios y enfoque en el generador (se coloca antes de la fuerza).

## Archivos que hay que publicar

```
index.html
manifest.json
sw.js
icons/
```

(La carpeta `.claude/` no hace falta.)

## Publicar gratis con GitHub Pages

1. Crea una cuenta en https://github.com (si no tienes).
2. Crea un repositorio nuevo, por ejemplo `mi-entreno` (público).
3. En el repositorio: **Add file → Upload files** y arrastra `index.html`, `manifest.json`, `sw.js` y la carpeta `icons`. Pulsa **Commit changes**.
4. Ve a **Settings → Pages**, en *Branch* elige `main` y `/ (root)`, y pulsa **Save**.
5. Al cabo de 1–2 minutos la app queda en `https://TU-USUARIO.github.io/mi-entreno/`.

Tus datos de entrenamiento **no** se suben: se guardan solo en el celular.

## Instalar en el celular

- **Android (Chrome):** abre el enlace → menú ⋮ → **Instalar app** (o *Añadir a pantalla de inicio*).
- **iPhone (Safari):** abre el enlace → botón Compartir → **Añadir a pantalla de inicio**.

Después ábrela desde el icono; funciona aunque no tengas señal en el gimnasio.

## Actualizar la app

1. Sube los archivos modificados al repositorio.
2. En `sw.js`, cambia `VERSION` (por ejemplo `mi-entreno-v2`) para que el celular descargue la versión nueva.
3. Cierra y abre la app dos veces en el celular.

## Copias de seguridad

Los datos viven en el navegador del celular. Usa **Historial → Exportar** de vez en cuando y guarda el `.json`
(Drive, correo…). Con **Importar** los recuperas en otro teléfono.

## Probar en el PC

```
python -m http.server 8765
```

y abre http://localhost:8765
