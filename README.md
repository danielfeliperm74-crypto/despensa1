# 🫙 Mi Despensa — PWA

Aplicación para organizar tu despensa con alertas de vencimiento. Funciona como app en tu celular sin necesidad de App Store ni Google Play.

---

## 🚀 Cómo publicarla gratis (paso a paso)

### Paso 1 — Crear cuenta en GitHub
1. Ve a [github.com](https://github.com) y crea una cuenta gratuita
2. Haz clic en **"New repository"** (botón verde)
3. Nómbralo `mi-despensa`, márcalo como **Public**, y haz clic en **Create repository**

### Paso 2 — Subir los archivos
En la página de tu repositorio vacío verás una opción **"uploading an existing file"**. Haz clic ahí y sube **todos los archivos** de esta carpeta manteniendo la estructura:

```
mi-despensa/
├── index.html
├── package.json
├── vite.config.js
├── src/
│   ├── main.jsx
│   └── App.jsx
└── public/
    └── icons/
        ├── icon-192.png
        └── icon-512.png
```

> ⚠️ Importante: sube los archivos respetando las carpetas. GitHub te permite arrastrar carpetas completas.

### Paso 3 — Publicar con Vercel
1. Ve a [vercel.com](https://vercel.com) y regístrate **con tu cuenta de GitHub**
2. Haz clic en **"Add New Project"**
3. Selecciona tu repositorio `mi-despensa`
4. Vercel detecta automáticamente que es Vite — no cambies nada
5. Haz clic en **"Deploy"** y espera ~1 minuto

¡Listo! Vercel te dará un enlace tipo:
```
https://mi-despensa-tuusuario.vercel.app
```

### Paso 4 — Instalarla en tu celular

**Android (Chrome):**
1. Abre el enlace en Chrome
2. Aparecerá un banner que dice **"Añadir a pantalla de inicio"**
3. Si no aparece: menú ⋮ → *"Añadir a pantalla de inicio"*

**iPhone (Safari):**
1. Abre el enlace en Safari
2. Toca el botón de compartir (cuadro con flecha ↑)
3. Selecciona **"Añadir a pantalla de inicio"**

### Paso 5 — Compartir con otra persona
Simplemente envíale el enlace de Vercel por WhatsApp o donde prefieras. Ellos pueden seguir el Paso 4 para instalarla en su celular también. 🎉

---

## 💻 Desarrollo local (opcional)

Si tienes Node.js instalado puedes correrla en tu computadora:

```bash
npm install
npm run dev
```

Abre [http://localhost:5173](http://localhost:5173) en tu navegador.

---

## 📦 Tecnologías usadas
- React 18
- Vite
- vite-plugin-pwa (service worker automático)
