import axios from "axios";

// Configuración centralizada de axios para toda la aplicación
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:4000/api",
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Interceptor para manejo de errores global
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Manejar errores de red o del servidor
    if (!error.response) {
      error.message = "Error de conexión. Verifica tu red.";
    } else if (error.response.status >= 500) {
      error.message = "Error del servidor. Intenta más tarde.";
    } else if (error.response.status === 401) {
      error.message = "No autorizado. Inicia sesión nuevamente.";
    }
    return Promise.reject(error);
  }
);

export default api;
