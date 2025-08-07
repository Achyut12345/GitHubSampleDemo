import axios from 'axios';

const API_URL = 'http://localhost:5001/api'; // .NET Core HTTP port for development

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Auth interfaces
export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  username: string;
  password: string;
  firstName: string;
  lastName: string;
  dateOfBirth?: string;
}

export interface AuthResponse {
  token: string;
  expires: string;
  user: User;
}

export interface User {
  id: number;
  email: string;
  username: string;
  firstName: string;
  lastName: string;
  dateOfBirth?: string;
  profileImageUrl: string;
  createdAt: string;
}

// Content interfaces
export interface Content {
  id: number;
  title: string;
  description: string;
  thumbnailUrl: string;
  videoUrl: string;
  trailerUrl: string;
  type: ContentType;
  rating: ContentRating;
  durationMinutes: number;
  releaseDate: string;
  director: string;
  cast: string[];
  genres: string[];
  imdbRating: number;
  viewCount: number;
  isFeatured: boolean;
  createdAt: string;
  isFavorite: boolean;
  watchProgress: number;
}

export interface ContentListItem {
  id: number;
  title: string;
  description: string;
  thumbnailUrl: string;
  type: ContentType;
  rating: ContentRating;
  durationMinutes: number;
  releaseDate: string;
  genres: string[];
  imdbRating: number;
  isFeatured: boolean;
  isFavorite: boolean;
  watchProgress: number;
}

export enum ContentType {
  Movie = 0,
  TVShow = 1,
  Documentary = 2,
  Series = 3
}

export enum ContentRating {
  G = 0,
  PG = 1,
  PG13 = 2,
  R = 3,
  NC17 = 4
}

export interface WatchHistory {
  id: number;
  contentId: number;
  contentTitle: string;
  thumbnailUrl: string;
  progressSeconds: number;
  totalDurationSeconds: number;
  isCompleted: boolean;
  watchedAt: string;
  seasonNumber?: number;
  episodeNumber?: number;
}

export interface UpdateWatchProgressRequest {
  contentId: number;
  progressSeconds: number;
  totalDurationSeconds: number;
  seasonNumber?: number;
  episodeNumber?: number;
}

// Token management
export const getToken = () => localStorage.getItem('token');
export const setToken = (token: string) => localStorage.setItem('token', token);
export const removeToken = () => localStorage.removeItem('token');

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      removeToken();
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (data: LoginRequest): Promise<AuthResponse> =>
    api.post('/auth/login', data).then(res => res.data),
  
  register: (data: RegisterRequest): Promise<AuthResponse> =>
    api.post('/auth/register', data).then(res => res.data),
  
  getProfile: (): Promise<User> =>
    api.get('/auth/profile').then(res => res.data),
  
  validateToken: (): Promise<{ message: string; userId: string }> =>
    api.get('/auth/validate').then(res => res.data),
};

// Content API
export const contentAPI = {
  getAllContent: (): Promise<ContentListItem[]> =>
    api.get('/content').then(res => res.data),
  
  getFeaturedContent: (): Promise<ContentListItem[]> =>
    api.get('/content/featured').then(res => res.data),
  
  getContentById: (id: number): Promise<Content> =>
    api.get(`/content/${id}`).then(res => res.data),
  
  searchContent: (query: string): Promise<ContentListItem[]> =>
    api.get(`/content/search?q=${encodeURIComponent(query)}`).then(res => res.data),
  
  getWatchHistory: (): Promise<WatchHistory[]> =>
    api.get('/content/history').then(res => res.data),
  
  updateWatchProgress: (data: UpdateWatchProgressRequest): Promise<{ message: string }> =>
    api.post('/content/watch-progress', data).then(res => res.data),
  
  toggleFavorite: (contentId: number): Promise<{ message: string }> =>
    api.post(`/content/${contentId}/favorite`).then(res => res.data),
  
  getFavorites: (): Promise<ContentListItem[]> =>
    api.get('/content/favorites').then(res => res.data),
};

export default api;