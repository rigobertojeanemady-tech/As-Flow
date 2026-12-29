// hooks/useTodos.ts
"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import toast from "react-hot-toast";
import { getTodos, createTodo, updateTodo, deleteTodo } from "@/lib/api";
import {
  Todo,
  Priority,
  FilterType,
  SortType,
  CreateTodoInput,
  UpdateTodoInput,
  ApiError,
} from "@/types/todo";

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<FilterType>("All");
  const [search, setSearch] = useState<string>("");
  const [ordering, setOrdering] = useState<SortType>("-created_at");

  // Debounced search (300ms)
  const [debouncedSearch, setDebouncedSearch] = useState<string>("");
  const searchTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (searchTimer.current) clearTimeout(searchTimer.current);
    searchTimer.current = setTimeout(() => {
      setDebouncedSearch(search);
    }, 300);
    return () => {
      if (searchTimer.current) clearTimeout(searchTimer.current);
    };
  }, [search]);

  // ─── Fetch ────────────────────────────────────────────────
  const fetchTodos = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getTodos({
        priority: filter === "All" ? undefined : (filter as Priority),
        search: debouncedSearch || undefined,
        ordering,
      });
      setTodos(data);
    } catch (err) {
      const apiErr = err as ApiError;
      setError(apiErr.message);
      toast.error(apiErr.message);
    } finally {
      setLoading(false);
    }
  }, [filter, debouncedSearch, ordering]);

  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  // ─── ADD (optimistic) ─────────────────────────────────────
  const addTodo = useCallback(
    async (input: CreateTodoInput): Promise<boolean> => {
      const tempId = -Date.now(); // négatif → jamais en conflit
      const optimistic: Todo = {
        id: tempId,
        title: input.title,
        description: input.description ?? null,
        completed: false,
        priority: input.priority ?? "Medium",
        priority_display: input.priority ?? "Medium",
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        finished_at: null,
      };

      setTodos((prev) => [optimistic, ...prev]);

      try {
        const created = await createTodo(input);
        setTodos((prev) => prev.map((t) => (t.id === tempId ? created : t)));
        toast.success("Tâche ajoutée");
        return true;
      } catch (err) {
        const apiErr = err as ApiError;
        // Rollback
        setTodos((prev) => prev.filter((t) => t.id !== tempId));
        toast.error(apiErr.message);
        return false;
      }
    },
    [],
  );

  // ─── TOGGLE completed (optimistic) ────────────────────────
  const toggleTodo = useCallback(
    async (todo: Todo): Promise<boolean> => {
      const previous = todos;
      // Optimistic update
      setTodos((prev) =>
        prev.map((t) =>
          t.id === todo.id
            ? {
                ...t,
                completed: !todo.completed,
                finished_at: !todo.completed ? new Date().toISOString() : null,
              }
            : t,
        ),
      );

      try {
        const updated = await updateTodo(todo.id, {
          completed: !todo.completed,
        });
        setTodos((prev) => prev.map((t) => (t.id === todo.id ? updated : t)));
        return true;
      } catch (err) {
        const apiErr = err as ApiError;
        // Rollback
        setTodos(previous);
        toast.error(apiErr.message);
        return false;
      }
    },
    [todos],
  );

  // ─── EDIT (optimistic) ────────────────────────────────────
  const editTodo = useCallback(
    async (id: number, input: UpdateTodoInput): Promise<boolean> => {
      const previous = todos;
      // Optimistic
      setTodos((prev) =>
        prev.map((t) => (t.id === id ? { ...t, ...input } : t)),
      );

      try {
        const updated = await updateTodo(id, input);
        setTodos((prev) => prev.map((t) => (t.id === id ? updated : t)));
        toast.success("Tâche modifiée");
        return true;
      } catch (err) {
        const apiErr = err as ApiError;
        setTodos(previous);
        toast.error(apiErr.message);
        return false;
      }
    },
    [todos],
  );

  // ─── DELETE (optimistic) ──────────────────────────────────
  const removeTodo = useCallback(
    async (id: number): Promise<boolean> => {
      const previous = todos;
      setTodos((prev) => prev.filter((t) => t.id !== id));

      try {
        await deleteTodo(id);
        toast.success("Tâche supprimée");
        return true;
      } catch (err) {
        const apiErr = err as ApiError;
        setTodos(previous);
        toast.error(apiErr.message);
        return false;
      }
    },
    [todos],
  );

  return {
    todos,
    loading,
    error,
    filter,
    setFilter,
    search,
    setSearch,
    ordering,
    setOrdering,
    fetchTodos,
    addTodo,
    toggleTodo,
    editTodo,
    removeTodo,
  };
}
