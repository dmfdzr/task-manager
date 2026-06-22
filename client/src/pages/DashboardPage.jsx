import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { useMemo, useState } from "react";
import AppLayout from "../components/AppLayout.jsx";
import FilterBar from "../components/FilterBar.jsx";
import MetricCard from "../components/MetricCard.jsx";
import TaskCard from "../components/TaskCard.jsx";
import TaskForm from "../components/TaskForm.jsx";
import TaskSkeleton from "../components/TaskSkeleton.jsx";
import Button from "../components/ui/Button.jsx";
import Modal from "../components/ui/Modal.jsx";
import { STATS } from "../constants/tasks.js";
import { useToast } from "../context/ToastContext.jsx";
import { useDebouncedValue } from "../hooks/useDebouncedValue.js";
import { getApiError } from "../services/api.js";
import { createTask, deleteTask, getTaskStats, getTasks, updateTask, updateTaskStatus } from "../services/taskService.js";

const initialFilters = {
  search: "",
  status: "",
  priority: "",
  category: "",
  sort: "-createdAt",
};

export default function DashboardPage() {
  const [filters, setFilters] = useState(initialFilters);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const debouncedSearch = useDebouncedValue(filters.search, 300);
  const queryClient = useQueryClient();
  const { notify } = useToast();

  const taskParams = useMemo(
    () => ({
      ...filters,
      search: debouncedSearch,
      page: 1,
      limit: 50,
    }),
    [debouncedSearch, filters]
  );

  const tasksQuery = useQuery({
    queryKey: ["tasks", taskParams],
    queryFn: () => getTasks(taskParams),
  });

  const statsQuery = useQuery({
    queryKey: ["task-stats"],
    queryFn: getTaskStats,
  });

  function invalidateTasks() {
    queryClient.invalidateQueries({ queryKey: ["tasks"] });
    queryClient.invalidateQueries({ queryKey: ["task-stats"] });
  }

  const createMutation = useMutation({
    mutationFn: createTask,
    onSuccess: () => {
      invalidateTasks();
      notify({ message: "Task created" });
      closeTaskModal();
    },
    onError: (error) => notify({ type: "error", message: getApiError(error) }),
  });

  const updateMutation = useMutation({
    mutationFn: updateTask,
    onSuccess: () => {
      invalidateTasks();
      notify({ message: "Task updated" });
      closeTaskModal();
    },
    onError: (error) => notify({ type: "error", message: getApiError(error) }),
  });

  const deleteMutation = useMutation({
    mutationFn: deleteTask,
    onSuccess: () => {
      invalidateTasks();
      notify({ message: "Task deleted" });
    },
    onError: (error) => notify({ type: "error", message: getApiError(error) }),
  });

  const statusMutation = useMutation({
    mutationFn: updateTaskStatus,
    onSuccess: () => {
      invalidateTasks();
      notify({ message: "Task status updated" });
    },
    onError: (error) => notify({ type: "error", message: getApiError(error) }),
  });

  const tasks = tasksQuery.data?.tasks || [];

  function openCreateModal() {
    setEditingTask(null);
    setIsTaskModalOpen(true);
  }

  function closeTaskModal() {
    setIsTaskModalOpen(false);
    setEditingTask(null);
  }

  function handleTaskSubmit(values) {
    const payload = { ...values, deadline: values.deadline || null };

    if (editingTask) {
      updateMutation.mutate({ id: editingTask._id, payload });
      return;
    }

    createMutation.mutate(payload);
  }

  function handleDelete(task) {
    deleteMutation.mutate(task._id);
  }

  return (
    <AppLayout>
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-5 px-4 py-6 sm:px-6 lg:px-8">
        <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium text-primary-dark">Plan better. Do more.</p>
            <h1 className="mt-1 text-2xl font-medium text-text">Dashboard</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-text-secondary">
              Track tasks by priority, category, and deadline without losing the operational context.
            </p>
          </div>
          <Button type="button" icon={Plus} onClick={openCreateModal}>
            New Task
          </Button>
        </header>

        <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {STATS.map((stat) => (
            <MetricCard key={stat.key} icon={stat.icon} label={stat.label} value={statsQuery.data?.[stat.key]} tone={stat.tone} />
          ))}
        </section>

        <FilterBar filters={filters} onChange={setFilters} />

        <section className="space-y-3">
          {tasksQuery.isLoading ? (
            <>
              <TaskSkeleton />
              <TaskSkeleton />
              <TaskSkeleton />
            </>
          ) : tasksQuery.isError ? (
            <div className="rounded-xl border border-danger/20 bg-danger-light p-5 text-sm text-danger-text">
              Failed to load tasks. Refresh the page or check your API connection.
            </div>
          ) : tasks.length ? (
            <AnimatePresence mode="popLayout">
              {tasks.map((task) => (
                <TaskCard
                  key={task._id}
                  task={task}
                  onDelete={handleDelete}
                  onEdit={(nextTask) => {
                    setEditingTask(nextTask);
                    setIsTaskModalOpen(true);
                  }}
                  onStatusChange={(id, status) => statusMutation.mutate({ id, status })}
                />
              ))}
            </AnimatePresence>
          ) : (
            <div className="rounded-xl border border-dashed border-primary/40 bg-surface p-8 text-center">
              <p className="text-lg font-medium text-text">No tasks found</p>
              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-text-secondary">
                Create your first task or adjust the filters to see more work items.
              </p>
              <Button type="button" className="mt-5" icon={Plus} onClick={openCreateModal}>
                New Task
              </Button>
            </div>
          )}
        </section>
      </div>

      <Modal isOpen={isTaskModalOpen} onClose={closeTaskModal} title={editingTask ? "Edit task" : "New task"}>
        <TaskForm
          initialTask={editingTask}
          isSubmitting={createMutation.isPending || updateMutation.isPending}
          onCancel={closeTaskModal}
          onSubmit={handleTaskSubmit}
        />
      </Modal>
    </AppLayout>
  );
}
