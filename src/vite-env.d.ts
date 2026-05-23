/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_URL: string;
  // Сюда в будущем будете добавлять новые переменные
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
