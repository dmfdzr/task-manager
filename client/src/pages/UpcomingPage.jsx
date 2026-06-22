import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AnimatePresence } from "framer-motion";
import { CalendarDays, Plus } from "lucide-react";
import { useMemo, useState } from "react";
import AppLayout from "../components/AppLayout.jsx";
import TaskCard from "../components/TaskCard.jsx";
import TaskForm from "../components/TaskForm.jsx";
import TaskSkeleton from "../components/TaskSkeleton.jsx";
import Button from "../components/ui/Button.jsx";
import Modal from "../components/ui/Modal.jsx";
import { useToast } from "../context/ToastContext.jsx";
import { useDebouncedValue } from "../hooks/useDebouncedValue.js";
import { getApiError } from "../services/api.js";
import { createTask, deleteTask, getTasks, updateTask, updateTaskStatus } from "../services/taskService.js";

export default function UpcomingPage() {
  const [search, setSearch] = useState("");
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const debouncedSearch = useDebouncedValue(search, 300);
  const queryClient = useQueryClient();
  const { notify } = useToast();

  const taskParams = useMemo(
    () => ({
      search: debouncedSearch,
      sort: "deadline",
      page: 1,
      limit: 50,
    }),
    [debouncedSearch]
  );

  const tasksQuery = useQuery({
    queryKey: ["tasks-upcoming", taskParams],
    queryFn: () => getTasks(taskParams),
  });

  function invalidateTasks() {
    queryClient.invalidateQueries({ queryKey: ["tasks-upcoming"] });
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

  const allTasks = tasksQuery.data?.tasks || [];
  const tasks = allTasks.filter((task) => task.deadline);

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
            <h1 className="text-2xl font-medium text-text">Upcoming</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-text-secondary">
              Tasks with deadlines, sorted by soonest. Stay ahead of what&rsquo;s coming next.
            </p>
          </div>
          <Button type="button" icon={Plus} onClick={openCreateModal}>
            New Task
          </Button>
        </header>

        <div className="rounded-xl border border-border bg-surface p-4 shadow-card">
          <label className="relative block">
            <span className="sr-only">Search task</span>
            <CalendarDays className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral" />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="min-h-11 w-full rounded-md border border-border bg-surface py-2 pl-9 pr-3 text-sm outline-none transition placeholder:text-neutral focus:border-primary focus:ring-2 focus:ring-primary-light"
              placeholder="Search upcoming tasks"
            />
          </label>
        </div>

        <section className="space-y-3">
          {tasksQuery.isLoading ? (
            <>
              <TaskSkeleton />
              <TaskSkeleton />
              <TaskSkeleton />
            </>
          ) : tasksQuery.isError ? (
            <div className="rounded-xl border border-danger-20 bg-danger-light p-5 text-sm text-danger-text">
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
            <div className="rounded-xl border border-dashed border-primary-40 bg-surface p-8 text-center">
              <CalendarDays className="mx-auto h-10 w-10 text-primary-50" />
              <p className="mt-3 text-lg font-medium text-text">No upcoming tasks</p>
              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-text-secondary">
                Create a task with a deadline to see it here. Stay on top of your schedule.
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
