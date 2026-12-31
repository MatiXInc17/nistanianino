# Nistanianino Dictionary
- **Ejecutar:** descomprime y abre `index.html` en el navegador. No necesita instalación.
- **Añadir palabras:** en `datos/vocabulario.js`, escribe `Español = nistanianino` bajo su categoría. Añade ` ?` al final si está pendiente.
- **Publicar:** sube la carpeta a Netlify o GitHub Pages.
- **Pruebas (opcional, con Node):** `node pruebas.js`
- **Archivos:** `motor.js` (reglas), `app.js` e `index.html` (interfaz).

## Publicar con GitHub y Cloudflare Pages
1. Crea una cuenta en github.com y un repositorio nuevo (puede ser privado): github.com/new
2. En el repositorio: **Add file → Upload files**. Arrastra el *contenido* de la carpeta (index.html en la raíz, y la carpeta datos) y pulsa **Commit changes**.
3. En dash.cloudflare.com: **Workers & Pages → Create application → pestaña Pages → Import an existing Git repository**.
4. Autoriza GitHub, elige el repositorio y pulsa **Begin setup**.
5. Framework preset: ninguno. Build command: `exit 0`. Build output directory: `/`
6. **Save and Deploy**. Tendrás una dirección `*.pages.dev`, que funciona en el móvil.

Cada cambio que guardes en GitHub se publica solo.

## Voz
Usa la voz en español del navegador, por lo que la pronunciación es aproximada. Las reglas están en `voz.js`.
