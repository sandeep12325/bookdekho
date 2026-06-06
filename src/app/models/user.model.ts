export interface Register {
    first_name: string;
    username: string;
    email: string;
    phone: string;
    address: string;
    password: string;
    confirm_password: string;
}

export interface LoginPayload {
    username: string;
    password: string;
}
export interface userData {
    username: string;
    email: string;
    first_name?: string;
    phone?: string;
    address?: string;
}

export interface LoginResponse {
    status: boolean;
    message: string;
    data: userData
}