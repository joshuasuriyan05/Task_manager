import { handleResponse } from './httpClient';
import { getAuthHeaders } from './authHeaders';

const API_BASE_URL =
    import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';

export async function getTasks() {
    // const response = await fetch(
    //     `${API_BASE_URL}/tasks`,
    //     {
    //         headers: getAuthHeaders(),
    //     }
    // );
    // return handleResponse(response);
    return  Promise.resolve([])
}
export async function getTaskById(taskId) {
    const response = await fetch(
        `${API_BASE_URL}/tasks/${tasks}`,
        {
            headers: getAuthHeaders(),
        }
    );
    return handleResponse(response);
}
export async function createTask(taskData) {
    const response = await fetch(
        `${API_BASE_URL}/tasks`,
        {
            method: 'POST',
            headers: getAuthHeaders(),
            body: JSON.stringify(taskData),
        }
    );
    return handleResponse(response);
}
export async function updateTask( taskId, taskData ) {
    const response = await fetch(
        `${API_BASE_URL}/tasks/${taskId}`,
        {
            method: 'PATCH',
            headers: getAuthHeaders(),
            body: JSON.stringify(taskData),
        }
    );
    return handleResponse(response);
}
export async function deleteTask(taskId) {
    const response = await fetch(
        `${API_BASE_URL}/task/${taskId}`,
        {
            method: 'DELETE',
            headers: getAuthHeaders(),
        }
    );
    if (response.status === 204) {
        return null;
    }
    return handleResponse(response);
}