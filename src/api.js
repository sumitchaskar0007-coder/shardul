import axios from 'axios';

/*
|--------------------------------------------------------------------------
| SAFE API BASE URL (NO UNDEFINED CRASH)
|--------------------------------------------------------------------------
| If VITE_API_BASE_URL is not set,
| it will automatically use Render backend.
|--------------------------------------------------------------------------
*/

const BASE_URL =
  import.meta.env?.VITE_API_BASE_URL ??
  'https://api.sharduljadhavar.com/api';

/*
|--------------------------------------------------------------------------
| IMAGE BASE (FOR BLOG / GALLERY IMAGES)
|--------------------------------------------------------------------------
| Removes /api safely
|--------------------------------------------------------------------------
*/

export const IMAGE_BASE = BASE_URL.endsWith('/api')
  ? BASE_URL.slice(0, -4)
  : BASE_URL;

// Create axios instance
const API = axios.create({
  baseURL: BASE_URL,
  timeout: 120000,
});

/*
|--------------------------------------------------------------------------
| REQUEST INTERCEPTOR – ADD JWT TOKEN
|--------------------------------------------------------------------------
*/
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('adminToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

/*
|--------------------------------------------------------------------------
| RESPONSE INTERCEPTOR – ERROR HANDLING
|--------------------------------------------------------------------------
*/
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (!error.response) {
      console.error('Network error:', error.message);
      alert('Network error. Please check backend or internet connection.');
      return Promise.reject(error);
    }

    if (error.response.status === 401) {
      localStorage.removeItem('adminToken');
      localStorage.removeItem('adminInfo');
      window.location.href = '/admin/login';
    }

    console.error('API Error:', {
      status: error.response.status,
      message:
        error.response?.data?.error ||
        error.response?.data?.message ||
        'Unexpected error',
      url: error.config?.url,
    });

    return Promise.reject(error);
  }
);

/*
|--------------------------------------------------------------------------
| ADMIN API
|--------------------------------------------------------------------------
*/
export const adminAPI = {
  login: (credentials) => API.post('/admin/login', credentials),
  getProfile: () => API.get('/admin/profile'),
  createAdmin: (data) => API.post('/admin/create', data),
};

/*
|--------------------------------------------------------------------------
| GALLERY API
|--------------------------------------------------------------------------
*/
export const galleryAPI = {
  getAll: () => API.get('/gallery'),
  getById: (id) => API.get(`/gallery/${id}`),
  create: (formData) =>
    API.post('/gallery', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  update: (id, formData) =>
    API.put(`/gallery/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  delete: (id) => API.delete(`/gallery/${id}`),
  getAllAdmin: () => API.get('/gallery/admin/all'),
};

/*
|--------------------------------------------------------------------------
| ANNOUNCEMENT API
|--------------------------------------------------------------------------
*/
export const announcementAPI = {
  getAll: () => API.get('/announcements'),
  getById: (id) => API.get(`/announcements/${id}`),
  create: (data) => API.post('/announcements', data),
  update: (id, data) => API.put(`/announcements/${id}`, data),
  delete: (id) => API.delete(`/announcements/${id}`),
  getAllAdmin: () => API.get('/announcements/admin/all'),
};

/*
|--------------------------------------------------------------------------
| CAREER API
|--------------------------------------------------------------------------
*/
export const careerAPI = {
  getAll: () => API.get('/careers'),
  getById: (id) => API.get(`/careers/${id}`),
  create: (data) => API.post('/careers', data),
  update: (id, data) => API.put(`/careers/${id}`, data),
  delete: (id) => API.delete(`/careers/${id}`),
  getAllAdmin: () => API.get('/careers/admin/all'),
};

/*
|--------------------------------------------------------------------------
| VIDEO API
|--------------------------------------------------------------------------
*/
export const videoAPI = {
  getAll: (params) => API.get('/videos', { params }),
  getById: (id) => API.get(`/videos/${id}`),
  getAllAdmin: (params) => API.get('/videos/admin/all', { params }),
  create: (formData) =>
    API.post('/videos', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  update: (id, formData) =>
    API.put(`/videos/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  delete: (id) => API.delete(`/videos/${id}`),
  togglePublish: (id) => API.patch(`/videos/${id}/toggle-publish`),
  toggleFeatured: (id) => API.patch(`/videos/${id}/toggle-featured`),
};
/*
|--------------------------------------------------------------------------
| BLOG API
|--------------------------------------------------------------------------
*/
export const blogAPI = {
  getAll: (params) => API.get('/blogs', { params }),
  getById: (id) => API.get(`/blogs/${id}`),
  getAllAdmin: () => API.get('/blogs/admin/all'),
  create: (formData) =>
    API.post('/blogs', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  update: (id, formData) =>
    API.put(`/blogs/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  delete: (id) => API.delete(`/blogs/${id}`),
  togglePublish: (id) => API.patch(`/blogs/${id}/toggle-publish`),
};

/*
|--------------------------------------------------------------------------
| HEALTH CHECK
|--------------------------------------------------------------------------
*/
export const checkAPIHealth = () => API.get('/test');

export default API;