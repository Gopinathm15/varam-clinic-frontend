import { supabase } from '../lib/supabase';

// API service constants and configuration
const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

class ApiService {
  constructor() {
    this.baseUrl = API_BASE_URL;
  }

  async getHeaders() {
    const headers = { 'Content-Type': 'application/json' };
    const { data } = await supabase.auth.getSession();
    const token = data?.session?.access_token;

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
    return headers;
  }

  async request(method, endpoint, body = null) {
    const config = {
      method,
      headers: await this.getHeaders(),
    };
    if (body) {
      config.body = JSON.stringify(body);
    }

    const response = await fetch(`${this.baseUrl}${endpoint}`, config);

    if (response.status === 401) {
      await supabase.auth.signOut();
      window.location.href = '/doctor-login';
      throw new Error('Unauthorized');
    }

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.detail || data.message || 'Something went wrong');
    }

    return data;
  }

  get(endpoint) { return this.request('GET', endpoint); }
  post(endpoint, body) { return this.request('POST', endpoint, body); }
  put(endpoint, body) { return this.request('PUT', endpoint, body); }
  delete(endpoint) { return this.request('DELETE', endpoint); }
}

const api = new ApiService();
export default api;

// Auth API
export const authApi = {
  getMe: () => api.get('/auth/me'),
  updateProfile: (data) => api.put('/auth/me', data),
};

// Appointments API
export const appointmentsApi = {
  getSlots: (date) => api.get(`/appointments/slots?date=${date}`),
  book: (data) => api.post('/appointments/book', data),
  getMy: () => api.get('/appointments/my'),
  getAll: (params = '') => api.get(`/appointments${params ? '?' + params : ''}`),
  updateStatus: (id, status) => api.put(`/appointments/${id}/status`, { status }),
};

// Consultations API
export const consultationsApi = {
  create: (data) => api.post('/consultations', data),
  update: (id, data) => api.put(`/consultations/${id}`, data),
  getByPatient: (patientId) => api.get(`/consultations/patient/${patientId}`),
};

// Patients API
export const patientsApi = {
  getAll: () => api.get('/patients'),
  search: (query) => api.get(`/patients/search?q=${encodeURIComponent(query)}`),
  getById: (id) => api.get(`/patients/${id}`),
};

// Feedbacks API
export const feedbacksApi = {
  getAll: () => api.get('/feedbacks'),
  submit: (data) => api.post('/feedbacks', data),
  toggleVisibility: (id, isVisible) => api.put(`/feedbacks/${id}/visibility`, { is_visible: isVisible }),
};

// Dashboard API
export const dashboardApi = {
  getStats: () => api.get('/dashboard/stats'),
};
