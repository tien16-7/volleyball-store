export interface User {
    id?: string;
    email: string;
    password: string;
    fullName: string;
    phone: string;
    address: string;
    role?: 'admin' | 'user';
}

export interface LoginRequest {
    email: string;
    password: string;
}

export interface RegisterRequest {
    email: string;
    password: string;
    fullName: string;
    phone: string;
    address: string; 
}

export interface AuthResponse {
    user: User;
    token: string;
}