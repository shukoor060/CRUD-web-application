import axios from 'axios';

const baseURL = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({ baseURL });

function unwrapError(err) {
  if (err.response && err.response.data) return err.response.data;
  return { message: err.message || 'Request failed' };
}

export async function fetchTasks(params = {}) {
  try {
    const { data } = await api.get('/tasks', { params });
    return data;
  } catch (err) {
    throw unwrapError(err);
  }
}

export async function fetchTask(id) {
  try {
    const { data } = await api.get(`/tasks/${id}`);
    return data;
  } catch (err) {
    throw unwrapError(err);
  }
}

export async function createTask(payload) {
  try {
    const { data } = await api.post('/tasks', payload);
    return data;
  } catch (err) {
    throw unwrapError(err);
  }
}

export async function updateTask(id, payload) {
  try {
    const { data } = await api.put(`/tasks/${id}`, payload);
    return data;
  } catch (err) {
    throw unwrapError(err);
  }
}

export async function deleteTask(id) {
  try {
    const { data } = await api.delete(`/tasks/${id}`);
    return data;
  } catch (err) {
    throw unwrapError(err);
  }
}

export const TASK_STATUSES = ['pending', 'in-progress', 'done'];
