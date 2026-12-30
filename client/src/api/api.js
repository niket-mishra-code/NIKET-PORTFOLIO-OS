import axios from 'axios';

export const ADMIN_TOKEN_KEY = 'portfolio-os-admin-token';

const BASE_URL = (import.meta.env.VITE_API_URL || 'http://localhost:5000/api').replace(/\/+$/, '');

export const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 25000,
});

api.interceptors.request.use((config) => {
  try {
    const token = window.localStorage.getItem(ADMIN_TOKEN_KEY);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  } catch {
    // Ignore storage read issues.
  }
  return config;
});

export function getApiErrorMessage(err, fallback = 'Something went wrong. Please try again.') {
  if (err?.response?.data?.error) {
    return err.response.data.error;
  }
  if (err?.code === 'ECONNABORTED') {
    return 'The backend is taking longer than expected to respond (it may be waking up). Please wait a few seconds and click Retry.';
  }
  if (err?.message === 'Network Error') {
    return import.meta.env.DEV
      ? `Cannot reach the backend at ${BASE_URL}. Make sure /server is running and try Retry.`
      : 'The backend server is waking up or temporarily unreachable. Please wait a few seconds and click Retry.';
  }
  return err?.message || fallback;
}

export const authApi = {
  login: async (password) => {
    const { data } = await api.post('/auth/login', { password });
    return data;
  },
  verify: async () => {
    const { data } = await api.get('/auth/verify');
    return data;
  },
};

export const profileApi = {
  get: async () => {
    const { data } = await api.get('/profile');
    return data;
  },
  create: async (payload) => {
    const { data } = await api.post('/profile', payload);
    return data;
  },
  update: async (payload) => {
    const { data } = await api.put('/profile', payload);
    return data;
  },
  remove: async (id) => {
    const { data } = await api.delete(id ? `/profile/${id}` : '/profile');
    return data;
  },
};

export const projectsApi = {
  getAll: async () => {
    const { data } = await api.get('/projects');
    return data;
  },
  create: async (payload) => {
    const { data } = await api.post('/projects', payload);
    return data;
  },
  update: async (id, payload) => {
    const { data } = await api.put(`/projects/${id}`, payload);
    return data;
  },
  remove: async (id) => {
    const { data } = await api.delete(`/projects/${id}`);
    return data;
  },
};

export const skillsApi = {
  getAll: async (category) => {
    const { data } = await api.get('/skills', {
      params: category ? { category } : undefined,
    });
    return data;
  },
  create: async (payload) => {
    const { data } = await api.post('/skills', payload);
    return data;
  },
  update: async (id, payload) => {
    const { data } = await api.put(`/skills/${id}`, payload);
    return data;
  },
  remove: async (id) => {
    const { data } = await api.delete(`/skills/${id}`);
    return data;
  },
};

export const educationApi = {
  getAll: async () => {
    const { data } = await api.get('/education');
    return data;
  },
  create: async (payload) => {
    const { data } = await api.post('/education', payload);
    return data;
  },
  update: async (id, payload) => {
    const { data } = await api.put(`/education/${id}`, payload);
    return data;
  },
  remove: async (id) => {
    const { data } = await api.delete(`/education/${id}`);
    return data;
  },
};
