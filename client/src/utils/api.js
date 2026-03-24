import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api',
});

API.interceptors.request.use((req) => {
  const token = localStorage.getItem('token');
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

export const authAPI = {
  register: (data) => API.post('/auth/register', data),
  login: (data) => API.post('/auth/login', data),
};

export const problemAPI = {
  getAll: (params) => API.get('/problems', { params }),
  create: (data) => API.post('/problems', data),
  history: () => API.get('/problems/history'),
  toggleFavorite: (id) => API.patch(`/problems/${id}/favorite`),
};

export const solutionAPI = {
  generate: (data) => API.post('/solutions/generate', data),
  like: (id) => API.patch(`/solutions/${id}/like`),
};

export default API;

