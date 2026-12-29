// lib/api.ts
import axios, { AxiosError } from "axios";
import {
  Todo,
  CreateTodoInput,
  UpdateTodoInput,
  GetTodosParams,
  ApiError,
} from "@/types/todo";

const BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000/api/";

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000,
});

// ─── Error interceptor: manova axios error ho ApiError ────────
api.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    const apiError: ApiError = {
      message: "Erreur de connexion au serveur",
      status: error.response?.status,
    };

    if (error.response?.data && typeof error.response.data === "object") {
      const data = error.response.data as Record<string, unknown>;

      if (typeof data.detail === "string") {
        apiError.message = data.detail;
      } else if (typeof data.message === "string") {
        apiError.message = data.message;
      } else {
        // Validation errors (DRF: { title: ["..."], priority: ["..."] })
        const details: Record<string, string[]> = {};
        let firstMessage = "";
        for (const [key, value] of Object.entries(data)) {
          if (Array.isArray(value)) {
            details[key] = value as string[];
            if (!firstMessage) firstMessage = value[0] as string;
          }
        }
        if (firstMessage) apiError.message = firstMessage;
        apiError.details = details;
      }
    } else if (error.message) {
      apiError.message = error.message;
    }

    return Promise.reject(apiError);
  }
);

// ─── Endpoints ────────────────────────────────────────────────

export const getTodos = async (params?: GetTodosParams): Promise<Todo[]> => {
  const { data } = await api.get<Todo[]>("todos/", { params });
  return data;
};

export const getTodo = async (id: number): Promise<Todo> => {
  const { data } = await api.get<Todo>(`todos/${id}/`);
  return data;
};

export const createTodo = async (input: CreateTodoInput): Promise<Todo> => {
  const { data } = await api.post<Todo>("todos/", input);
  return data;
};

export const updateTodo = async (
  id: number,
  input: UpdateTodoInput
): Promise<Todo> => {
  const { data } = await api.patch<Todo>(`todos/${id}/`, input);
  return data;
};

export const deleteTodo = async (id: number): Promise<void> => {
  await api.delete(`todos/${id}/`);
};