# Moodle Course Completion Dashboard

Dashboard full stack para reportes de finalización de cursos en Moodle.

## Stack
- React + Vite + Tailwind
- Node.js + Express
- MySQL
- Moodle core tables

## Qué resuelve
- cursos activos / ocultos
- usuarios activos / eliminados
- cursos completados al 100%
- porcentaje pendiente por curso
- detalle de usuarios por curso
- snapshot ETL para evitar consultas pesadas en vivo

## Backend
cd backend
npm install
cp .env.example .env
npm run dev

## Frontend
cd frontend
npm install
npm run dev