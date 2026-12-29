"use client";

import { useState } from "react";
import { useTodos } from "@/hooks/useTodos";
import {
  Todo,
  Priority,
  FilterType,
  SortType,
  CreateTodoInput,
  UpdateTodoInput,
} from "@/types/todo";
import { Pen, Trash } from "lucide-react";

// ─── Formatage de date (locale FR) ────────────────────────────
function formatDate(iso: string | null): string {
  if (!iso) return "—";
  const d = new Date(iso);
  if (isNaN(d.getTime())) return "—";
  return d.toLocaleString("fr-FR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

// ─── Badge de priorité ────────────────────────────────────────
function PriorityBadge({ priority }: { priority: Priority }) {
  const map: Record<Priority, string> = {
    High: "badge-error",
    Medium: "badge-warning",
    Low: "badge-success",
  };
  return <span className={`badge badge-sm ${map[priority]}`}>{priority}</span>;
}

export default function Home() {
  const {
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
  } = useTodos();

  // ─── État du formulaire de création ─────────────────────────
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<Priority>("Medium");
  const [submitting, setSubmitting] = useState(false);

  // ─── État du modal d'édition ────────────────────────────────
  const [editing, setEditing] = useState<Todo | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editPriority, setEditPriority] = useState<Priority>("Medium");
  const [savingEdit, setSavingEdit] = useState(false);

  // ─── État de confirmation de suppression ────────────────────
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [deletingTitle, setDeletingTitle] = useState("");

  // ─── Handlers ───────────────────────────────────────────────

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    setSubmitting(true);
    const payload: CreateTodoInput = {
      title: title.trim(),
      description: description.trim() || null,
      priority,
    };
    const ok = await addTodo(payload);
    if (ok) {
      setTitle("");
      setDescription("");
      setPriority("Medium");
    }
    setSubmitting(false);
  };

  const openEdit = (todo: Todo) => {
    setEditing(todo);
    setEditTitle(todo.title);
    setEditDescription(todo.description ?? "");
    setEditPriority(todo.priority);
  };

  const closeEdit = () => {
    setEditing(null);
    setSavingEdit(false);
  };

  const handleEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing || !editTitle.trim()) return;
    setSavingEdit(true);
    const payload: UpdateTodoInput = {
      title: editTitle.trim(),
      description: editDescription.trim() || null,
      priority: editPriority,
    };
    const ok = await editTodo(editing.id, payload);
    if (ok) closeEdit();
    else setSavingEdit(false);
  };

  const askDelete = (todo: Todo) => {
    setDeletingId(todo.id);
    setDeletingTitle(todo.title);
  };

  const confirmDelete = async () => {
    if (deletingId == null) return;
    const id = deletingId;
    setDeletingId(null);
    await removeTodo(id);
  };

  // ─── Rendu ──────────────────────────────────────────────────

  const FILTERS: FilterType[] = ["All", "High", "Medium", "Low"];

  return (
    <main className="min-h-screen bg-base-200 py-10 px-4">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* En-tête */}
        <header className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">AsFlow</h1>
            <p className="text-sm opacity-70">
              Gestion de tâches — Next.js · DRF · DaisyUI
            </p>
          </div>
          <span className="badge badge-outline">
            {todos.length} tâche{todos.length > 1 ? "s" : ""}
          </span>
          <a
            href="https://github.com/rigobertojeanemady-tech/As-Flow"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Ouvrir mon profil GitHub"
            className="
    inline-flex items-center justify-center
    w-10 h-10 rounded-full
    bg-base-300/60 hover:bg-primary
    text-base-content hover:text-primary-content
    border border-base-content/10 hover:border-primary
    transition-all duration-200
    hover:scale-105 active:scale-95
    focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-base-100
    group
  "
            title="Lien github de l'application"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-5 h-5 transition-transform duration-200 group-hover:rotate-6"
              aria-hidden="true"
            >
              <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.43-2.69 5.41-5.25 5.69.41.35.78 1.05.78 2.12 0 1.53-.01 2.76-.01 3.14 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
            </svg>
          </a>
        </header>

        {/* Formulaire de création */}
        <section className="card bg-base-100 shadow-sm">
          <div className="card-body">
            <h2 className="card-title text-base">Nouvelle tâche</h2>
            <form onSubmit={handleCreate} className="space-y-3">
              <div className="flex flex-col md:flex-row gap-2">
                <input
                  type="text"
                  className="input input-bordered input-sm flex-1"
                  placeholder="Titre de la tâche…"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  maxLength={200}
                  required
                />
                <select
                  className="select select-bordered select-sm md:w-40"
                  value={priority}
                  onChange={(e) => setPriority(e.target.value as Priority)}
                >
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </select>
                <button
                  type="submit"
                  className="btn btn-primary btn-sm"
                  disabled={submitting || !title.trim()}
                >
                  {submitting ? (
                    <span className="loading loading-spinner loading-xs" />
                  ) : (
                    "Ajouter"
                  )}
                </button>
              </div>
              <textarea
                className="textarea textarea-bordered textarea-sm w-full"
                placeholder="Description (optionnelle)…"
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                maxLength={1000}
              />
            </form>
          </div>
        </section>

        {/* Filtres, recherche et tri */}
        <section className="card bg-base-100 shadow-sm">
          <div className="card-body py-4">
            <div className="flex flex-col lg:flex-row gap-3 items-stretch lg:items-center">
              {/* Filtre par priorité */}
              <div className="join">
                {FILTERS.map((f) => (
                  <button
                    key={f}
                    type="button"
                    className={`btn btn-sm join-item ${
                      filter === f ? "btn-primary" : "btn-ghost"
                    }`}
                    onClick={() => setFilter(f)}
                  >
                    {f}
                  </button>
                ))}
              </div>

              {/* Recherche */}
              <input
                type="text"
                className="input input-bordered input-sm flex-1"
                placeholder="Rechercher…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              {/* Tri */}
              <select
                className="select select-bordered select-sm w-44"
                value={ordering}
                onChange={(e) => setOrdering(e.target.value as SortType)}
              >
                <option value="-created_at">Plus récentes</option>
                <option value="created_at">Plus anciennes</option>
                <option value="priority">Priorité (A→Z)</option>
                <option value="-priority">Priorité (Z→A)</option>
                <option value="title">Titre (A→Z)</option>
                <option value="-title">Titre (Z→A)</option>
              </select>
            </div>
          </div>
        </section>

        {/* Contenu principal */}
        <section className="card bg-base-100 shadow-sm">
          <div className="card-body p-0">
            {/* Erreur */}
            {error && !loading && (
              <div className="alert alert-error m-4">
                <span>{error}</span>
                <button
                  className="btn btn-sm btn-ghost"
                  onClick={() => fetchTodos()}
                >
                  Réessayer
                </button>
              </div>
            )}

            {/* Chargement initial */}
            {loading && (
              <div className="p-6 space-y-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="skeleton h-10 w-full" />
                ))}
              </div>
            )}

            {/* État vide */}
            {!loading && !error && todos.length === 0 && (
              <div className="text-center py-16 opacity-70">
                <p className="text-lg font-medium">Aucune tâche</p>
                <p className="text-sm">
                  Ajoutez votre première tâche avec le formulaire ci-dessus.
                </p>
              </div>
            )}

            {/* Table des tâches */}
            {!loading && !error && todos.length > 0 && (
              <div className="overflow-x-auto">
                <table className="table table-sm">
                  <thead>
                    <tr>
                      <th className="w-10"></th>
                      <th>Titre</th>
                      <th className="hidden md:table-cell">Description</th>
                      <th className="hidden lg:table-cell">Créée le</th>
                      <th className="hidden lg:table-cell">Terminée le</th>
                      <th className="w-24 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {todos.map((todo) => (
                      <tr key={todo.id} className="hover">
                        <td>
                          <input
                            type="checkbox"
                            className="checkbox checkbox-sm checkbox-primary"
                            checked={todo.completed}
                            onChange={() => toggleTodo(todo)}
                          />
                        </td>
                        <td>
                          <div className="flex items-center gap-2">
                            <span
                              className={`font-medium ${
                                todo.completed ? "line-through opacity-60" : ""
                              }`}
                            >
                              {todo.title}
                            </span>
                            <PriorityBadge priority={todo.priority} />
                          </div>
                        </td>
                        <td className="hidden md:table-cell max-w-xs truncate opacity-80">
                          {todo.description || "—"}
                        </td>
                        <td className="hidden lg:table-cell text-xs opacity-70 whitespace-nowrap">
                          {formatDate(todo.created_at)}
                        </td>
                        <td className="hidden lg:table-cell text-xs opacity-70 whitespace-nowrap">
                          {formatDate(todo.finished_at)}
                        </td>
                        <td className="text-right">
                          <div className="flex justify-end gap-1">
                            <button
                              type="button"
                              className="btn btn-success rounde"
                              onClick={() => openEdit(todo)}
                              aria-label="Modifier"
                            >
                              <Pen className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              className="btn btn-error"
                              onClick={() => askDelete(todo)}
                              aria-label="Supprimer"
                            >
                              <Trash />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </section>
      </div>

      {/* Modal d'édition */}
      {editing && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          onClick={closeEdit}
        >
          <div
            className="card bg-base-100 w-full max-w-md shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="card-body">
              <h2 className="card-title">Modifier la tâche</h2>
              <form onSubmit={handleEdit} className="space-y-3">
                <input
                  type="text"
                  className="input input-bordered input-sm w-full"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  maxLength={200}
                  required
                />
                <textarea
                  className="textarea textarea-bordered textarea-sm w-full"
                  rows={3}
                  value={editDescription}
                  onChange={(e) => setEditDescription(e.target.value)}
                  maxLength={1000}
                />
                <select
                  className="select select-bordered select-sm w-full"
                  value={editPriority}
                  onChange={(e) => setEditPriority(e.target.value as Priority)}
                >
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </select>
                <div className="card-actions justify-end pt-2">
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={closeEdit}
                    disabled={savingEdit}
                  >
                    Annuler
                  </button>
                  <button
                    type="submit"
                    className="btn btn-primary btn-sm"
                    disabled={savingEdit || !editTitle.trim()}
                  >
                    {savingEdit ? (
                      <span className="loading loading-spinner loading-xs" />
                    ) : (
                      "Enregistrer"
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation de suppression */}
      {deletingId != null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          onClick={() => setDeletingId(null)}
        >
          <div
            className="card bg-base-100 w-full max-w-sm shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="card-body">
              <h2 className="card-title">Supprimer la tâche ?</h2>
              <p className="text-sm opacity-80">
                «&nbsp;{deletingTitle}&nbsp;» sera définitivement supprimée.
              </p>
              <div className="card-actions justify-end pt-3">
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => setDeletingId(null)}
                >
                  Annuler
                </button>
                <button
                  type="button"
                  className="btn btn-error btn-sm"
                  onClick={confirmDelete}
                >
                  Supprimer
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
