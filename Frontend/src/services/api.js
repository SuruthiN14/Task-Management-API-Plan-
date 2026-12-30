
import axios from "axios";

// Backend API connection
const API = axios.create({
  baseURL: "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// Get all tasks (supports filters and search)
export const getTasks = async (params = {}) => {
  const response = await API.get("/tasks", { params });
  return response.data;
};

// Get task statistics
export const getTaskStats = async () => {
  const response = await API.get("/tasks/stats");
  return response.data;
};

// Create a new task
export const createTask = async (taskData) => {
  const response = await API.post("/tasks", taskData);
  return response.data;
};

// Update an existing task
export const updateTask = async (id, taskData) => {
  const response = await API.patch(`/tasks/${id}`, taskData);
  return response.data;
};

// Delete a task
export const deleteTask = async (id) => {
  const response = await API.delete(`/tasks/${id}`);
  return response.data;
};

export default API;
