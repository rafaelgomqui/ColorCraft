# 🎨 ColorCraft

Aplicación web full-stack para crear, visualizar, guardar y exportar paletas de colores. Integra generación de paletas mediante Inteligencia Artificial (Google Gemini) y ofrece una previsualización en vivo (Landing Page dinámica) aplicando las paletas de color.

## 🚀 Tecnologías

- **Frontend**: React 19, Vite, TypeScript, Tailwind CSS, Zustand, react-i18next, Framer Motion.
- **Backend**: Node.js, Express, TypeScript, Prisma ORM, SQLite, JWT.
- **IA**: Google Gemini 2.5-flash.

## ⚙️ Configuración del Entorno (.env)

Debes crear un archivo `.env` en la ruta `/server/.env` con el siguiente formato:

```env
JWT_SECRET="cadena_aleatoria_de_al_menos_32_caracteres"
DATABASE_URL="file:./dev.db"
PORT=3001
CORS_ORIGIN="http://localhost:5173"
GEMINI_API_KEY="tu_api_key_de_gemini"
```

Genera un `JWT_SECRET` aleatorio, por ejemplo con `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`. El servidor no arranca si falta o tiene menos de 32 caracteres. `CORS_ORIGIN` admite varios orígenes separados por comas.

Crea la base de datos local con `npx prisma db push` dentro de `/server`. El archivo `dev.db` está en `.gitignore` y no debe subirse al repositorio.

## 🔒 Seguridad

- Contraseñas almacenadas con hash bcrypt (coste 12) y autenticación JWT (HS256, 24 h).
- Control de acceso por propietario en las paletas.
- CORS restringido a los orígenes configurados y cabeceras de seguridad con Helmet.
- Limitación de peticiones en login, registro y generación con IA.
- Validación de entrada (formato HEX, longitudes) y errores genéricos hacia el cliente; el detalle solo se registra en el servidor.

## 🛠️ Instalación Local

1. Instalar dependencias del Frontend (raíz):
   ```bash
   npm install
   ```

2. Instalar dependencias del Backend:
   ```bash
   cd server
   npm install
   ```

## 🏃 Ejecución

Para iniciar el proyecto en desarrollo:

1. **Levantar Backend** (en el directorio `/server`):
   ```bash
   npm run dev
   ```
   > El servidor se iniciará en `http://localhost:3001`.

2. **Levantar Frontend** (en el directorio raíz):
   ```bash
   npm run dev
   ```
   > El cliente se abrirá automáticamente en el puerto configurado.
