import axios from "axios";

export const todosApi = axios.create({
    baseURL: import.meta.env.VITE_BASE_URL,
    headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
    },
})

todosApi.interceptors.request.use(
    config => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config
    }
)

export const register = async (body) => {
        const response = await todosApi.post(`/api/auth/register`, body)
        return response.data;
}

export const login = async (body) => {
        const response = await todosApi.post(`/api/auth/login`, body)
        return response.data;
}

export const me = async () => {
        const response = await todosApi.get(`/api/auth/me` )
        return response.data;
}

export const getTasks = async () => {
        const response = await todosApi.get(`/api/todos`)
        return response.data;
}

export const getTask = async (taskId) => {
        const response = await todosApi.get(`/api/todos/${taskId}`)
        return response.data;
}

export const deleteTask = async (taskId) => {
        const response = await todosApi.delete(`/api/todos/${taskId}`)
        return response.data;
}

export const createTask = async (body) => {
        const response = await todosApi.post(`/api/todos`, body)
        return response.data;
}

export const updateTask = async (taskId, body) => {
        const response = await todosApi.patch(`/api/todos/${taskId}`, body)
        return response.data;
}

export const toggleTaskStatus = async (taskId) => {
        const response = await todosApi.patch(`/api/todos/${taskId}/toggle`)
        return response.data;
}
