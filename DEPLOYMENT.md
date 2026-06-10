# Despliegue — Proyecto 2 (Evaluación de Accesibilidad)

## Stack

| Capa       | Tecnología                   |
| ---------- | ---------------------------- |
| Frontend   | React 19 + Vite 8            |
| Estilos    | Tailwind CSS v4              |
| Backend    | Node.js + Express (Ernesto)  |
| Tiempo real | Socket.IO                  |
| Base de datos | PostgreSQL (backend)     |
| Hosting frontend | Vercel               |
| Hosting backend | Railway / Render        |

---

## 1. Crear repositorio en GitHub

1. Abrir [github.com/new](https://github.com/new)
2. Nombre del repo: `Proyecto2` (o el que uses)
3. **NO** marcar "Initialize with README" (ya tenemos archivos)
4. Crear el repo vacío

5. En la terminal del proyecto, ejecutar:

```bash
git init
git add .
git commit -m "feat: inicialización completa del frontend"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/Proyecto2.git
git push -u origin main
```

6. Ir a Settings → Developer settings → Personal access tokens → Tokens (classic)
   - Crear token con scopes: `repo`, `admin:repo_hook`
   - Copiarlo para usarlo en el login al hacer push

---

## 2. Configurar Sentry (monitoreo de errores)

1. Abrir [https://sentry.io/signup/](https://sentry.io/signup/)
2. Registrarse con email o GitHub/Google
3. Crear organización (nombre sugerido: `proyecto2`)
4. Crear proyecto → elegir plataforma **React**
5. En la página de configuración del proyecto, copiar el **DSN**
   - Se ve así: `https://xxxxx@xxxxx.ingest.us.sentry.io/1234567`
   - También se encuentra en **Settings > Projects > [proyecto] > Client Keys**
6. En Vercel (paso 4), agregar `VITE_SENTRY_DSN` con el valor copiado

> **Localmente**: crear archivo `.env` en la raíz y pegar:
> ```
> VITE_SENTRY_DSN=https://xxxxx@xxxxx.ingest.us.sentry.io/1234567
> ```
> (reemplazar con tu DSN real)

---

## 3. Configurar Plausible Analytics

### Opción A: Plausible Cloud (recomendada)

1. Abrir [https://plausible.io/register](https://plausible.io/register)
2. Registrarse con email (gratis 30 días, luego desde €9/mes)
3. Añadir sitio web con el dominio que tendrá la app:
   - Si aún no tienes dominio, usa `proyecto2.vercel.app` temporal
   - Cuando tengas dominio personalizado, actualízalo
4. Copiar el nombre del sitio registrado (ej: `app.proyecto2.com`)
5. En Vercel (paso 4), agregar `VITE_PLAUSIBLE_DOMAIN` con ese valor

### Opción B: Self-hosted con Docker (avanzado)

1. Seguir [https://plausible.io/docs/self-hosting](https://plausible.io/docs/self-hosting)
2. Configurar `VITE_PLAUSIBLE_URL` con la URL de tu servidor
3. Configurar `VITE_PLAUSIBLE_DOMAIN` con el dominio monitoreado

---

## 4. Desplegar en Vercel (desde GitHub)

### Automático (conectar repo)

1. Ir a [https://vercel.com/new](https://vercel.com/new)
2. Importar el repositorio `Proyecto2` desde GitHub
3. Configurar proyecto:
   - **Framework Preset**: Vite (se detecta automáticamente)
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Root Directory**: dejar vacío (o `./`)
4. En **Environment Variables**, agregar:

| Variable                 | Valor (ejemplo)                      |
| ------------------------ | ------------------------------------ |
| `VITE_API_URL`           | `https://api.proyecto2.com/api`      |
| `VITE_SOCKET_URL`        | `https://api.proyecto2.com`          |
| `VITE_SENTRY_DSN`        | (el DSN de Sentry del paso 2)        |
| `VITE_PLAUSIBLE_DOMAIN`  | (el dominio de Plausible del paso 3) |

5. Hacer clic en **Deploy**
6. Esperar a que termine (1-2 minutos)
7. Vercel asigna una URL tipo `proyecto2.vercel.app`

### Manual (CLI, alternativa)

```bash
# Instalar Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy (primera vez: configura proyecto interactivamente)
npm run build
vercel --prod
```

### Dominio personalizado (opcional)

1. En Vercel Dashboard > Settings > Domains
2. Agregar `app.proyecto2.com`
3. Seguir instrucciones para configurar DNS (CNAME apuntando a `cname.vercel-dns.com`)
4. Esperar propagación (5-30 minutos)

---

## 5. Post-deploy: verificar

### Lo que ya funciona

- **Login/registro** con mock users
- **Dashboard de cliente** con lista de proyectos
- **Formulario multi-paso** con categorías, respuestas y fotos
- **Panel de especialista** con tabla de pendientes y revisión
- **Panel admin** con KPIs, gráficas, usuarios y licencias
- **Notificaciones** vía Socket.IO (con fallback polling)
- **Optimización de imágenes** (compresión, lazy loading, virtual scroll)
- **Offline** con Dexie (borradores y sincronización)

### Lo que requiere backend real

| Funcionalidad | Mock actual | Reemplazar con |
| ------------- | ----------- | -------------- |
| Login/Auth | Usuarios hardcodeados en `AuthContext.jsx` | POST `/api/auth/login` |
| Diagnósticos | Array en `diagnosticosApi.js` | CRUD en `/api/diagnosticos` |
| Admin KPIs | Datos mock en `adminApi.js` | GET `/api/admin/kpis` |
| Socket.IO | No conecta (no hay servidor WS) | Backend con Socket.IO |
| Email | `console.log()` simulado | Servicio real de email |

---

## 6. Pruebas de humo

### Smoke tests (contra producción)

```
# Reemplazar https://proyecto2.vercel.app por tu URL real
```

#### 1. Registro y login
- Abrir `https://proyecto2.vercel.app/login`
- Ingresar credenciales de prueba:
  - **Cliente:** `santiagoacostastl@gmail.com` / `todoaccesible123`
  - **Especialista:** `especialista@test.com` / `admin123`
  - **Admin:** `admin@test.com` / `admin123`
- Verificar redirección al dashboard correspondiente según el rol

#### 2. Creación de proyecto
- Iniciar sesión como cliente
- Hacer clic en botón "+" flotante
- Llenar paso 1 (datos generales), paso 2 (categorías con respuestas), paso 3 (resumen)
- Hacer clic en "Enviar diagnóstico"
- Ver pantalla de confirmación

#### 3. Diagnóstico con fotos
- En paso 2, expandir categoría, responder preguntas (Sí/No/No aplica)
- Subir foto con ImageUploader (verificar compresión, preview, progreso)
- Verificar que aparece en el resumen del paso 3

#### 4. WebSockets (sin backend real)
- Al no haber servidor WS, el indicador mostrará "● Polling" (amarillo)
- La app funciona con polling cada 10s como fallback
- Cuando Ernesto despliegue el backend, cambiar a "● En vivo" (verde)

#### 5. Consola del navegador (F12)
- Verificar que no hay errores 404 o de JS
- Verificar que Sentry no reporta errores (si configurado)
- Abrir Red → ver que las peticiones a la API fallan con mock (esperado sin backend)

---

## 7. Monitoreo

### Sentry
- Ir a `https://sentry.io/organizations/<org>/issues/`
- Si todo está bien: sin errores
- Source maps se suben automáticamente si `VITE_SENTRY_DSN` está definido

### Analytics (Plausible)
- Ir a `https://plausible.io/<dominio>`
- Después de unas horas aparecen:
  - **Registro** → cuando alguien se registra
  - **InicioSesion** → cuando alguien inicia sesión
  - **DiagnosticoCompletado** → cuando se envía un diagnóstico
  - **ExportarDatos** → cuando admin exporta datos

---

## Variables de Entorno (referencia)

| Variable             | Obligatoria | Default               | Descripción                              |
| -------------------- | ----------- | --------------------- | ---------------------------------------- |
| `VITE_API_URL`       | Sí          | `http://localhost:3000/api` | URL base del backend REST API       |
| `VITE_SOCKET_URL`    | Sí          | `http://localhost:3000`     | URL del servidor Socket.IO          |
| `VITE_SENTRY_DSN`    | No          | —                     | DSN de Sentry para monitoreo de errores  |
| `VITE_PLAUSIBLE_DOMAIN` | No       | —                     | Dominio para Plausible Analytics         |
| `VITE_PLAUSIBLE_URL` | No          | `https://plausible.io` | URL del servidor Plausible (self-hosted) |

---

## URLs esperadas

| Entorno   | URL                              |
| --------- | -------------------------------- |
| Producción | `https://proyecto2.vercel.app`  |
| Preview    | `https://proyecto2-git-*.vercel.app` |
| Desarrollo | `http://localhost:5173`          |
| Backend    | (definir con Ernesto)            |
| Sentry     | `https://<org>.sentry.io`        |
| Plausible  | `https://plausible.io/<dominio>` |

---

## Notas técnicas

- El build produce ~808 kB (Recharts + react-window). Si urge reducir, usar `React.lazy()` para pages de admin.
- Tailwind v4 usa `@import "tailwindcss"` + plugin `@tailwindcss/vite` (no `@tailwind` directives).
- Socket.IO cae a polling cada 10s si WebSocket no está disponible.
- Source maps en producción solo si `VITE_SENTRY_DSN` está definido.
- El archivo `.env` con secrets **no** se sube al repo (está en `.gitignore`). Solo `.env.example` sirve de plantilla.
