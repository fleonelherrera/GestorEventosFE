import router from '@/router';
import axios from 'axios'

const api = axios.create({
   baseURL: import.meta.env.VITE_API_URL
});

// INTERCEPTOR DE SOLICITUD
api.interceptors.request.use(
   (config) => {
      const token = localStorage.getItem('token');
      if (token && token !== 'undefined') {
         config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
   },
   (error) => {
      return Promise.reject(error);
   }
);

// INTERCEPTOR DE RESPUESTA
api.interceptors.response.use(
   (response) => response,
   (error) => {
      if (error.response && error.response.status === 401) {
         localStorage.clear();
         router.push({ name: 'login'});
      }
      return Promise.reject(error);
   }
);

export default api