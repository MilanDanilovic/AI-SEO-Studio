import axios from 'axios';

export const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Project API
export const projectsApi = {
  list: () => api.get('/projects'),
  create: (data: { name: string; domain: string }) => api.post('/projects', data),
  get: (id: string) => api.get(`/projects/${id}`),
};

// Keywords API
export const keywordsApi = {
  list: (projectId: string) => api.get(`/keywords/${projectId}`),
  ingest: (projectId: string, keywords: any[]) => 
    api.post(`/keywords/${projectId}/ingest`, { keywords }),
  cluster: (projectId: string) => 
    api.post(`/keywords/${projectId}/cluster`),
};

// Pages API
export const pagesApi = {
  list: (projectId: string) => api.get(`/pages/${projectId}`),
  analyze: (projectId: string, url: string) =>
    api.post(`/pages/${projectId}/analyze`, { url }),
  fixes: (projectId: string, url: string) =>
    api.post(`/pages/${projectId}/fixes`, { url }),
};

// Content API
export const contentApi = {
  list: (projectId: string) => api.get(`/content/${projectId}`),
  draft: (projectId: string, data: any) =>
    api.post(`/content/${projectId}/draft`, data),
};

// Predict API
export const predictApi = {
  list: (projectId: string) => api.get(`/predict/${projectId}`),
  predict: (projectId: string, data: any) =>
    api.post(`/predict/${projectId}/uplift`, data),
};

