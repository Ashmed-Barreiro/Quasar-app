# Nuxt + Quasar Mobile delivery

Este proyecto incluye dos partes:

- `server/` + `app/`: la aplicación web en Nuxt 4 con autenticación por cookies y CRUD de tasks.
- `mobile-quasar/`: el frontend móvil en Quasar preparado para Android con Capacitor y autenticación por token Bearer.

## 1) Nuxt web + API

### Instalación

```bash
npm install
cp .env.example .env
npm run db:push
npm run dev
```

### Variables de entorno

```env
NUXT_SESSION_PASSWORD=pon_aqui_una_clave_de_al_menos_32_caracteres
DB_FILE_NAME=sqlite.db
NUXT_OAUTH_GITHUB_CLIENT_ID=
NUXT_OAUTH_GITHUB_CLIENT_SECRET=
```

### Rutas web

- `http://localhost:3000/register`
- `http://localhost:3000/login`
- `http://localhost:3000/dashboard`

### API móvil añadida

La app móvil usa endpoints propios con token Bearer para evitar problemas de cookies en Android:

- `POST /api/mobile/register`
- `POST /api/mobile/login`
- `POST /api/mobile/logout`
- `GET /api/mobile/me`
- `GET /api/mobile/tasks`
- `POST /api/mobile/tasks`
- `PUT /api/mobile/tasks/:id`
- `DELETE /api/mobile/tasks/:id`

También se ha añadido una tabla `mobile_tokens` y un middleware CORS para `/api/mobile/*`.

## 2) Quasar móvil

Entra en la carpeta `mobile-quasar/`.

### Instalación

```bash
npm install
cp .env.example .env
npm run dev
```

### Variables de entorno

```env
VITE_API_BASE_URL=http://localhost:3000/api/mobile
```

Para Android Emulator cambia esa URL a:

```env
VITE_API_BASE_URL=http://10.0.2.2:3000/api/mobile
```

### Añadir Capacitor y ejecutar Android

```bash
npx quasar mode add capacitor
npx quasar dev -m capacitor -T android
```

### Build Android

```bash
npx quasar build -m capacitor -T android
```

## 3) Flujo recomendado para la demo

1. Arranca Nuxt en el puerto 3000.
2. Arranca Quasar.
3. Registra un usuario desde el móvil.
4. Inicia sesión.
5. Crea, edita y elimina tasks desde la app.
