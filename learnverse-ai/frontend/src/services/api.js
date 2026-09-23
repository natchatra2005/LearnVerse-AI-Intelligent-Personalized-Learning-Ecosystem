import axios from 'axios';

const API = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem('learnverse_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  login: (data) => API.post('/auth/login', data),
  register: (data) => API.post('/auth/register', data),
  forgotPassword: (data) => API.post('/auth/forgot-password', data),
};

export const dashboardAPI = {
  getSummary: () => API.get('/dashboard'),
};

export const courseAPI = {
  getCourses: () => API.get('/courses'),
  getCourse: (id) => API.get(`/courses/${id}`),
  createCourse: (data) => API.post('/courses', data),
  updateCourse: (id, data) => API.put(`/courses/${id}`, data),
  deleteCourse: (id) => API.delete(`/courses/${id}`),
};

export const materialAPI = {
  getMaterials: (courseId) => API.get(`/courses/${courseId}/materials`),
  uploadMaterial: (courseId, formData) => API.post(`/courses/${courseId}/materials`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  deleteMaterial: (courseId, materialId) => API.delete(`/courses/${courseId}/materials/${materialId}`),
  reprocessMaterial: (courseId, materialId) => API.post(`/courses/${courseId}/materials/${materialId}/reprocess`),
};

export const tutorAPI = {
  sendMessage: (courseId, data) => API.post(`/courses/${courseId}/chat`, data),
  getChatHistory: (courseId) => API.get(`/courses/${courseId}/chat/history`),
};

export const notesAPI = {
  generateNotes: (courseId, data) => API.post(`/courses/${courseId}/notes/generate`, data),
  getNotes: (courseId) => API.get(`/courses/${courseId}/notes`),
  deleteNote: (courseId, noteId) => API.delete(`/courses/${courseId}/notes/${noteId}`),
};

export const flashcardAPI = {
  generateFlashcards: (courseId, data) => API.post(`/courses/${courseId}/flashcards/generate`, data),
  getFlashcards: (courseId) => API.get(`/courses/${courseId}/flashcards`),
};

export const quizAPI = {
  generateQuiz: (courseId, data) => API.post(`/courses/${courseId}/quizzes/generate`, data),
  getQuizzes: (courseId) => API.get(`/courses/${courseId}/quizzes`),
  getQuiz: (courseId, quizId) => API.get(`/courses/${courseId}/quizzes/${quizId}`),
  submitQuiz: (quizId, data) => API.post(`/quizzes/${quizId}/submit`, data),
  getResults: (courseId) => API.get(`/courses/${courseId}/results`),
};

export const analyticsAPI = {
  getCourseAnalytics: (courseId) => API.get(`/courses/${courseId}/analytics`),
  getRecommendations: (courseId) => API.get(`/courses/${courseId}/recommendations`),
  getOverallAnalytics: () => API.get('/analytics'),
  getProgress: () => API.get('/progress'),
};

export const careerAPI = {
  analyzeResume: (formData) => API.post('/career/resume/analyze', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  analyzeSkills: (data) => API.post('/career/skills/analyze', data),
  generateInterview: (data) => API.post('/career/interview/generate', data),
};

export const groupAPI = {
  getGroups: () => API.get('/groups'),
  createGroup: (data) => API.post('/groups', data),
  joinGroup: (id) => API.post(`/groups/${id}/join`),
};

export const rewardAPI = {
  getRewards: () => API.get('/rewards'),
  getLeaderboard: () => API.get('/rewards/leaderboard'),
};

export const profileAPI = {
  getProfile: () => API.get('/profile'),
  updateProfile: (data) => API.put('/profile', data),
  updateSettings: (data) => API.put('/settings', data),
};

export const adminAPI = {
  getStats: () => API.get('/admin/stats'),
  getUsers: () => API.get('/admin/users'),
  getCourses: () => API.get('/admin/courses'),
};

export default API;
