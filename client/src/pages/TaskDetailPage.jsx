import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { format, parseISO } from "date-fns";
import { ArrowLeft, Edit3, Trash2 } from "lucide-react";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import AppLayout from "../components/AppLayout.jsx";
import TaskForm from "../components/TaskForm.jsx";
import Badge from "../components/ui/Badge.jsx";
import Button from "../components/ui/Button.jsx";
import ConfirmDialog from "../components/ui/ConfirmDialog.jsx";
import Modal from "../components/ui/Modal.jsx";
import { CATEGORY_OPTIONS, PRIORITY_OPTIONS, STATUS_OPTIONS, getOption } from "../constants/tasks.js";
import { useToast } from "../context/ToastContext.jsx";
import { getApiError } from "../services/api.js";
import { deleteTask, getTask, updateTask, updateTaskStatus } from "../services/taskService.js";

export default function TaskDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { notify } = useToast();
  const [isEditing, setIsEditing] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const taskQuery = useQuery({
    queryKey: ["task", id],
    queryFn: () => getTask(id),
  });

  function invalidateTask() {
    queryClient.invalidateQueries({ queryKey: ["task", id] });
    queryClient.invalidateQueries({ queryKey: ["tasks"] });
    queryClient.invalidateQueries({ queryKey: ["task-stats"] });
  }

  const updateMutation = useMutation({
    mutationFn: updateTask,
    onSuccess: () => {
      invalidateTask();
      notify({ message: "Task updated" });
      setIsEditing(false);
    },
    onError: (error) => notify({ type: "error", message: getApiError(error) }),
  });

  const statusMutation = useMutation({
    mutationFn: updateTaskStatus,
    onSuccess: () => {
      invalidateTask();
      notify({ message: "Task status updated" });
    },
    onError: (error) => notify({ type: "error", message: getApiError(error) }),
  });

  const deleteMutation = useMutation({
    mutationFn: deleteTask,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
      queryClient.invalidateQueries({ queryKey: ["task-stats"] });
      notify({ message: "Task deleted" });
      navigate("/");
    },
    onError: (error) => notify({ type: "error", message: getApiError(error) }),
  });

  const task = taskQuery.data;
  const status = task ? getOption(STATUS_OPTIONS, task.status) : null;
  const priority = task ? getOption(PRIORITY_OPTIONS, task.priority) : null;
  const category = task ? getOption(CATEGORY_OPTIONS, task.category) : null;

  function handleSubmit(values) {
    updateMutation.mutate({ id: task._id, payload: { ...values, deadline: values.deadline || null } });
  }

  return (
    <AppLayout>
      <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="inline-flex min-h-10 items-center gap-2 rounded-md text-sm font-medium text-slate-600 hover:text-primary-dark"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </button>

        {taskQuery.isLoading ? (
          <div className="mt-5 space-y-4 rounded-xl border border-black/10 bg-white p-6 shadow-sm">
            <div className="h-6 w-1/2 animate-pulse rounded bg-slate-200" />
            <div className="flex gap-2">
              <div className="h-7 w-20 animate-pulse rounded-md bg-slate-100" />
              <div className="h-7 w-20 animate-pulse rounded-md bg-slate-100" />
            </div>
            <div className="h-4 w-full animate-pulse rounded bg-slate-100" />
            <div className="h-4 w-4/5 animate-pulse rounded bg-slate-100" />
          </div>
        ) : taskQuery.isError ? (
          <div className="mt-5 rounded-xl border border-danger/20 bg-danger-light p-6 text-danger-text">
            Task could not be loaded. It may have been deleted or you may not have access.
          </div>
        ) : (
          <article className="mt-5 overflow-hidden rounded-xl border border-black/10 bg-white shadow-sm">
            {/* Priority rail */}
            <div className={`h-1.5 w-full ${task.priority === "high" ? "bg-danger" : task.priority === "medium" ? "bg-warning" : "bg-success"}`} />

            <div className="p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h1 className="text-2xl font-medium text-slate-950">{task.title}</h1>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <Badge type="status" tone={task.status} icon={status?.icon}>
                      {status?.label}
                    </Badge>
                    <Badge type="priority" tone={task.priority} icon={priority?.icon}>
                      {priority?.label}
                    </Badge>
                    <Badge icon={category?.icon}>{category?.label}</Badge>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button type="button" variant="outline" icon={Edit3} onClick={() => setIsEditing(true)}>
                    Edit
                  </Button>
                  <Button type="button" variant="danger" icon={Trash2} onClick={() => setShowDeleteConfirm(true)}>
                    Delete
                  </Button>
                </div>
              </div>

              <dl className="mt-6 grid gap-4 border-t border-black/10 pt-6 sm:grid-cols-2">
                <div>
                  <dt className="text-xs font-medium uppercase tracking-wide text-neutral">Deadline</dt>
                  <dd className="mt-1 text-sm text-slate-800">
                    {task.deadline ? format(parseISO(task.deadline), "dd MMM yyyy") : "No deadline"}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium uppercase tracking-wide text-neutral">Created</dt>
                  <dd className="mt-1 text-sm text-slate-800">{format(parseISO(task.createdAt), "dd MMM yyyy HH:mm")}</dd>
                </div>
                <div>
                  <dt className="text-xs font-medium uppercase tracking-wide text-neutral">Last Updated</dt>
                  <dd className="mt-1 text-sm text-slate-800">{format(parseISO(task.updatedAt), "dd MMM yyyy HH:mm")}</dd>
                </div>
                <div>
                  <dt className="text-xs font-medium uppercase tracking-wide text-neutral">Completed</dt>
                  <dd className="mt-1 text-sm text-slate-800">
                    {task.completedAt ? format(parseISO(task.completedAt), "dd MMM yyyy HH:mm") : "Not completed"}
                  </dd>
                </div>
              </dl>

              <div className="mt-6 border-t border-black/10 pt-6">
                <h2 className="text-[15px] font-medium text-slate-950">Description</h2>
                <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-slate-600">
                  {task.description || "No description provided."}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2 border-t border-black/10 pt-6">
                <p className="w-full text-xs font-medium uppercase tracking-wide text-neutral">Quick status change</p>
                {STATUS_OPTIONS.map((option) => (
                  <Button
                    key={option.value}
                    type="button"
                    variant={option.value === task.status ? "primary" : "outline"}
                    onClick={() => statusMutation.mutate({ id: task._id, status: option.value })}
                    disabled={statusMutation.isPending || option.value === task.status}
                  >
                    {option.label}
                  </Button>
                ))}
              </div>
            </div>
          </article>
        )}
      </div>

      <Modal isOpen={isEditing} onClose={() => setIsEditing(false)} title="Edit task">
        <TaskForm initialTask={task} isSubmitting={updateMutation.isPending} onCancel={() => setIsEditing(false)} onSubmit={handleSubmit} />
      </Modal>

      <ConfirmDialog
        isOpen={showDeleteConfirm}
        onClose={() => setShowDeleteConfirm(false)}
        onConfirm={() => deleteMutation.mutate(task?._id)}
        isLoading={deleteMutation.isPending}
        title="Delete task"
        description={`Are you sure you want to permanently delete "${task?.title}"? This action cannot be undone.`}
      />
    </AppLayout>
  );
}
