import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000, // Порт для локального сервера разработки (npm run dev)
    open: true, // Автоматически открывать браузер при запуске
  },
  preview: {
    port: 3000, // Порт для предпросмотра собранного проекта (npm run preview)
    open: true, // Автоматически открывать браузер
  },
});
