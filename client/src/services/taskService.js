import { api } from "./api.js";

function compactParams(params) {
  return Object.fromEntries(
    Object.entries(params).filter(([, value]) => value !== "" && value !== null && value !== undefined)
  );
}

export async function getTasks(params) {
  const { data } = await api.get("/tasks", { params: compactParams(params) });
  return data;
}

export async function getTask(id) {
  const { data } = await api.get(`/tasks/${id}`);
  return data.task;
}

export async function getTaskStats() {
  const { data } = await api.get("/tasks/stats");
  return data;
}

export async function createTask(payload) {
  const { data } = await api.post("/tasks", payload);
  return data.task;
}

export async function updateTask({ id, payload }) {
  const { data } = await api.put(`/tasks/${id}`, payload);
  return data.task;
}

export async function deleteTask(id) {
  const { data } = await api.delete(`/tasks/${id}`);
  return data;
}

export async function updateTaskStatus({ id, status }) {
  const { data } = await api.patch(`/tasks/${id}/status`, { status });
  return data.task;
}
