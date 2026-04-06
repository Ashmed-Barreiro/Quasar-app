# Quasar mobile app

Frontend móvil con Quasar CLI + Vite conectado a la API móvil de Nuxt.

## Instalación

```bash
npm install
cp .env.example .env
npm run dev
```

## API base URL

- Navegador local: `http://localhost:3000/api/mobile`
- Emulador Android: `http://10.0.2.2:3000/api/mobile`

## Modo Android con Capacitor

```bash
npx quasar mode add capacitor
npm run dev:android
```

## Build APK

```bash
npm run build:android
```
