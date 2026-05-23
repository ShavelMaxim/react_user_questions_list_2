import axios from "axios";

// 1. Создаем изолированный инстанс Axios
const apiClient = axios.create({
  // Забираем URL из созданного вами .env.local
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 10000, // Таймаут 10 секунд (если сервер не ответит, запрос отменится)
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

// 2. Перехватчик запросов (Request Interceptor)
// Автоматически добавляет токен авторизации к каждому запросу, если он есть в localStorage
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

// 3. Перехватчик ответов (Response Interceptor)
// Глобальный перехват ошибок (например, если токен протух, разлогиниваем пользователя)
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      // Сервер ответил статус-кодом, который выходит за пределы 2xx
      if (error.response.status === 401) {
        console.warn("Сессия устарела, требуется авторизация");
        localStorage.removeItem("token");
        // Здесь в будущем будет редирект на страницу логина
      }
    } else if (error.request) {
      // Запрос был сделан, но ответ не получен (проблемы с сетью)
      console.error("Ошибка сети. Проверьте подключение к интернету");
    } else {
      console.error("Что-то пошло не так:", error.message);
    }
    return Promise.reject(error);
  },
);

export default apiClient;
