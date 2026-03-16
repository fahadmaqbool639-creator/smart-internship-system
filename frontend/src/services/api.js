import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api'
});

// Automatically token add karo har request mein
API.interceptors.request.use((req) => {
  const token = localStorage.getItem('token');
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

// Student APIs
export const registerStudent = (data) => API.post('/students/register', data);
export const loginStudent = (data) => API.post('/students/login', data);
export const getStudentProfile = () => API.get('/students/profile');
export const updateStudentProfile = (data) => API.put('/students/profile', data);