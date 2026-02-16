import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add a request interceptor to add the auth token to headers
api.interceptors.request.use(
  (config) => {
    const userInfo = localStorage.getItem('userInfo');
    if (userInfo) {
      const { token } = JSON.parse(userInfo);
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export const login = async (email, password) => {
  const { data } = await api.post('/users/login', { email, password });
  localStorage.setItem('userInfo', JSON.stringify(data));
  return data;
};

export const register = async (name, email, password, role) => {
  const { data } = await api.post('/users', { name, email, password, role });
  localStorage.setItem('userInfo', JSON.stringify(data));
  return data;
};

export const logout = () => {
  localStorage.removeItem('userInfo');
};

export const getServices = async () => {
  const { data } = await api.get('/services');
  return data;
};

export const getServiceById = async (id) => {
  const { data } = await api.get(`/services/${id}`);
  return data;
};

export const createService = async (serviceData) => {
  const { data } = await api.post('/services', serviceData);
  return data;
};

export const createBooking = async (bookingData) => {
    const { data } = await api.post('/bookings', bookingData);
    return data;
};

export const getMyBookings = async () => {
    const { data } = await api.get('/bookings/mybookings');
    return data;
};

export const getProviderBookings = async () => {
    const { data } = await api.get('/bookings/provider');
    return data;
};

export const updateBookingStatus = async (id, status) => {
    const { data } = await api.put(`/bookings/${id}/status`, { status });
    return data;
};

export default api;