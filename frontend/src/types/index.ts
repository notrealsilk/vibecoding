export interface User {
  id: number;
  username: string;
  email: string;
  provider: string;
  role: string;
  createdAt: string;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  tokenType: string;
  user: User;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface SignupRequest {
  username: string;
  email: string;
  password: string;
}

export interface Board {
  id: number;
  title: string;
  content: string;
  author: {
    id: number;
    username: string;
    email: string;
  };
  viewCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface BoardRequest {
  title: string;
  content: string;
}

export interface PageResponse<T> {
  content: T[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
  first: boolean;
  last: boolean;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}
