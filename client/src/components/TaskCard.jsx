import { format, isBefore, parseISO } from "date-fns";
import { CalendarDays, Edit3, MoreHorizontal, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { CATEGORY_OPTIONS, PRIORITY_OPTIONS, STATUS_OPTIONS, getOption } from "../constants/tasks.js";
import Badge from "./ui/Badge.jsx";
import Button from "./ui/Button.jsx";

const priorityRail = {
  high: "bg-danger",
  medium: "bg-warning",
  low: "bg-success",
};

const statusFlow = {
  todo: "in_progress",
  in_progress: "done",
  done: "todo",
};

export default function TaskCard({ task, onDelete, onEdit, onStatusChange }) {
  const status = getOption(STATUS_OPTIONS, task.status);
  const priority = getOption(PRIORITY_OPTIONS, task.priority);
  const category = getOption(CATEGORY_OPTIONS, task.category);
  const deadline = task.deadline ? parseISO(task.deadline) : null;
  const isOverdue = deadline && task.status !== "done" && isBefore(deadline, new Date());

  return (
    <article className="relative overflow-hidden rounded-xl border border-black/10 bg-white shadow-sm transition hover:shadow-soft">
      <div className={`absolute inset-y-0 left-0 w-1 ${priorityRail[task.priority]}`} />
      <div className="p-4 pl-5">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <Link to={`/tasks/${task._id}`} className="text-[15px] font-medium text-slate-950 hover:text-primary-dark">
              {task.title}
            </Link>
            {task.description ? <p className="mt-1 line-clamp-2 text-sm leading-6 text-slate-600">{task.description}</p> : null}
          </div>
          <button
            type="button"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-md text-slate-500 hover:bg-slate-100"
            aria-label={`Open ${task.title} details`}
          >
            <MoreHorizontal className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <Badge type="status" tone={task.status} icon={status?.icon}>
            {status?.label}
          </Badge>
          <Badge type="priority" tone={task.priority} icon={priority?.icon}>
            {priority?.label}
          </Badge>
          <Badge icon={category?.icon}>{category?.label}</Badge>
        </div>

        <div className="mt-4 flex flex-col gap-3 border-t border-black/10 pt-4 sm:flex-row sm:items-center sm:justify-between">
          <div className={`flex items-center gap-2 text-xs ${isOverdue ? "text-danger-text" : "text-slate-500"}`}>
            <CalendarDays className="h-4 w-4" />
            {deadline ? format(deadline, "dd MMM yyyy") : "No deadline"}
            {isOverdue ? <span className="font-medium">Overdue</span> : null}
          </div>
          <div className="flex flex-wrap gap-2">
            <Button type="button" variant="ghost" className="min-h-9 px-3" onClick={() => onStatusChange(task._id, statusFlow[task.status])}>
              Move to {getOption(STATUS_OPTIONS, statusFlow[task.status])?.label}
            </Button>
            <Button type="button" variant="outline" className="min-h-9 px-3" icon={Edit3} onClick={() => onEdit(task)}>
              Edit
            </Button>
            <Button type="button" variant="ghost" className="min-h-9 px-3 text-danger-text hover:bg-danger-light" icon={Trash2} onClick={() => onDelete(task)}>
              Delete
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}
