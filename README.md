# Agencia de Tours – Full-Stack (NestJS + React + CASL)

## Requisitos
- Docker Desktop
- Node.js 18+
- Postman (para las pruebas)

## Arranque Rápido
```bash
# 1) Base de datos
docker compose up -d

# 2) Backend
cd backend
npm install
npm run start:dev   # Se aplican entidades y se hace el seed del admin
# API en http://localhost:3000

# 3) Frontend
cd ../frontend
npm install
npm run dev
# UI en http://localhost:5173
```

### Credenciales de Admin (seed)
- Email: `admin@admin.com`
- Password: `Admin123!`

### Endpoints principales
- `POST /auth/register`  -> Crea usuario (rol por defecto: editor)
- `POST /auth/login`     -> Devuelve `access_token`
- `GET /tours`           -> Requiere permisos `read` sobre `Tour`
- `POST /tours`          -> Requiere permisos `create` (`editor` o `admin`)
- `PATCH /tours/:id`     -> Requiere `update`
- `DELETE /tours/:id`    -> Requiere `delete` (solo `admin`)

### CASL (Reglas)
- `admin`: `manage` sobre `all` (puede hacer todo)
- `editor`: `create`, `read`, `update` sobre `Tour`

### Postman
Importa el archivo `postman/AgenciaTours.postman_collection.json`.
1. Haz Login (admin) y copia el `access_token` a la variable `{{token}}` de la colección.
2. Prueba los endpoints de `Tours`.

### Notas
- TypeORM está en `synchronize: true` para facilitar el laboratorio.
- Variables configurables en `backend/.env`.