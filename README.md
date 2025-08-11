# 💬 Real-Time Chat (React + Tailwind + Shadcn + Bun)

Chat en tiempo real enfocado en demostrar un **frontend moderno, animado y optimizado**, con backend mínimo como relay de mensajes.

---

## 🚀 Stack

- **Frontend:** React + TypeScript + TailwindCSS 4 + Shadcn UI + Zustand + Framer Motion.
- **Backend:** Bun + ws (WebSocket) como relay de eventos.
- **Persistencia:** LocalStorage (opcional) en el cliente.
- **Despliegue:** Frontend en Vercel, Backend en Railway/Render.

---

## 📂 Estructura de carpetas

real-time-chat/
├─ server/ # Bun + ws (WebSocket relay)
├─ client/ # React + Tailwind + Shadcn UI + Zustand
└─ README.md

---

## 🔧 Instalación

### 1️⃣ Clonar repositorio

```bash
git clone https://github.com/tu-usuario/real-time-chat.git
cd real-time-chat

### 2️⃣ Instalar dependencias
* Servidor
cd server
bun install
cd ..
* Cliente
cd client
bun install
cd ..
▶️ Ejecución en desarrollo
Backend
bash
cd server
bun run server.ts
Servidor disponible en ws://localhost:8080.

Frontend
bash
cd client
bun dev
Frontend en http://localhost:5173 (o el que indique Vite).

🌍 Variables de entorno
En client/.env:

VITE_WS_URL=ws://localhost:8080
```
