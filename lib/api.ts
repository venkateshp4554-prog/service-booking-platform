const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export async function fetchFromAPI(endpoint: string, options: RequestInit = {}) {
    const token = typeof window !== 'undefined' ? localStorage.getItem('servicex-token') : null;

    const headers: HeadersInit = {
        'Content-Type': 'application/json',
        ...options.headers,
    };

    if (token) {
        (headers as any)['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        headers,
    });

    if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        const error = new Error(errorData.message || `API Error: ${response.statusText}`);
        (error as any).data = errorData; // Attach full error data
        throw error;
    }

    const data = await response.json();
    return data.data || data;
}

export const api = {
    health: () => fetchFromAPI('/health'),
    auth: {
        login: (credentials: any) => fetchFromAPI('/auth/login', {
            method: 'POST',
            body: JSON.stringify(credentials),
        }),
        register: (userData: any) => fetchFromAPI('/auth/register', {
            method: 'POST',
            body: JSON.stringify(userData),
        }),
    },
    services: {
        getAll: () => fetchFromAPI('/services'),
        getOne: (id: string) => fetchFromAPI(`/services/${id}`),
        create: (data: any) => fetchFromAPI('/services', {
            method: 'POST',
            body: JSON.stringify(data),
        }),
        update: (id: string, data: any) => fetchFromAPI(`/services/${id}`, {
            method: 'PUT',
            body: JSON.stringify(data),
        }),
        delete: (id: string) => fetchFromAPI(`/services/${id}`, {
            method: 'DELETE',
        }),
    },
    bookings: {
        getAll: () => fetchFromAPI('/bookings'),
        getOne: (id: string) => fetchFromAPI(`/bookings/${id}`),
        create: (data: any) => fetchFromAPI('/bookings', {
            method: 'POST',
            body: JSON.stringify(data),
        }),
        updateStatus: (id: string, status: string, extraData: any = {}) => fetchFromAPI(`/bookings/${id}/status`, {
            method: 'PATCH',
            body: JSON.stringify({ status, ...extraData }),
        }),
    },
    admin: {
        getStats: () => fetchFromAPI('/admin/stats'),
        getUsers: () => fetchFromAPI('/admin/users'),
        updateUserStatus: (id: string, isActive: boolean) => fetchFromAPI(`/admin/users/${id}/status`, {
            method: 'PATCH',
            body: JSON.stringify({ isActive }),
        }),
    },
    profile: {
        get: () => fetchFromAPI('/profile'),
        update: (data: any) => fetchFromAPI('/profile', {
            method: 'PUT',
            body: JSON.stringify(data),
        }),
        changePassword: (data: any) => fetchFromAPI('/profile/change-password', {
            method: 'POST',
            body: JSON.stringify(data),
        }),
    },
    items: {
        getAll: () => fetchFromAPI('/items'),
        getOne: (id: string) => fetchFromAPI(`/items/${id}`),
        create: (data: any) => fetchFromAPI('/items', {
            method: 'POST',
            body: JSON.stringify(data),
        }),
        update: (id: string, data: any) => fetchFromAPI(`/items/${id}`, {
            method: 'PUT',
            body: JSON.stringify(data),
        }),
        delete: (id: string) => fetchFromAPI(`/items/${id}`, {
            method: 'DELETE',
        }),
    },
    combos: {
        getAll: () => fetchFromAPI('/combos'),
        create: (data: any) => fetchFromAPI('/combos', {
            method: 'POST',
            body: JSON.stringify(data),
        }),
        update: (id: string, data: any) => fetchFromAPI(`/combos/${id}`, {
            method: 'PUT',
            body: JSON.stringify(data),
        }),
        delete: (id: string) => fetchFromAPI(`/combos/${id}`, {
            method: 'DELETE',
        }),
    },
    caterers: {
        getAll: () => fetchFromAPI('/caterers'),
        getCatalog: (id: string) => fetchFromAPI(`/caterers/${id}/catalog`),
    },
    payments: {
        getAll: () => fetchFromAPI('/payments'),
        create: (data: any) => fetchFromAPI('/payments', {
            method: 'POST',
            body: JSON.stringify(data),
        }),
    },
};
