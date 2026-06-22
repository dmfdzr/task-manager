import { AnimatePresence, motion } from "framer-motion";
import { format, isBefore, parseISO } from "date-fns";
import { CalendarDays, Edit3, MoreHorizontal, Trash2 } from "lucide-react";
import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { CATEGORY_OPTIONS, PRIORITY_OPTIONS, STATUS_OPTIONS, getOption } from "../constants/tasks.js";
import Badge from "./ui/Badge.jsx";
import Button from "./ui/Button.jsx";
import ConfirmDialog from "./ui/ConfirmDialog.jsx";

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

export default function TaskCard({ task, onDelete, onEdit, onStatusChange, isDeleting = false }) {
  const [showConfirm, setShowConfirm] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  const status = getOption(STATUS_OPTIONS, task.status);
  const priority = getOption(PRIORITY_OPTIONS, task.priority);
  const category = getOption(CATEGORY_OPTIONS, task.category);
  const deadline = task.deadline ? parseISO(task.deadline) : null;
  const isOverdue = deadline && task.status !== "done" && isBefore(deadline, new Date());

  function handleMenuToggle() {
    setMenuOpen((prev) => !prev);
  }

  function handleEdit() {
    setMenuOpen(false);
    onEdit(task);
  }

  function handleDeleteRequest() {
    setMenuOpen(false);
    setShowConfirm(true);
  }

  return (
    <>
      <motion.article
        layout
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
        transition={{ duration: 0.3 }}
        className="relative overflow-hidden rounded-xl border border-border bg-surface shadow-card transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-card-hover"
      >
        <div className={`absolute inset-y-0 left-0 w-1 ${priorityRail[task.priority]}`} />
        <div className="p-4 pl-5">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <Link to={`/tasks/${task._id}`} className="text-[15px] font-medium text-text hover:text-primary-dark">
                {task.title}
              </Link>
              {task.description ? (
                <p className="mt-1 line-clamp-2 text-sm leading-6 text-text-secondary">{task.description}</p>
              ) : null}
            </div>

            {/* Actions menu */}
            <div className="relative shrink-0" ref={menuRef}>
              <button
                type="button"
                className="grid h-9 w-9 place-items-center rounded-md text-text-secondary hover:bg-hover"
                aria-label={`Options for ${task.title}`}
                onClick={handleMenuToggle}
              >
                <MoreHorizontal className="h-5 w-5" />
              </button>
              <AnimatePresence>
                {menuOpen && (
                  <>
                    {/* eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions */}
                    <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} />
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 top-10 z-20 w-36 origin-top-right rounded-lg border border-border bg-surface py-1 shadow-card"
                    >
                      <button
                        type="button"
                        className="flex w-full items-center gap-2 px-3 py-2 text-sm text-text-secondary hover:bg-hover"
                        onClick={handleEdit}
                      >
                        <Edit3 className="h-4 w-4" />
                        Edit
                      </button>
                      <button
                        type="button"
                        className="flex w-full items-center gap-2 px-3 py-2 text-sm text-danger-text hover:bg-danger-light"
                        onClick={handleDeleteRequest}
                      >
                        <Trash2 className="h-4 w-4" />
                        Delete
                      </button>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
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

          <div className="mt-4 flex flex-col gap-3 border-t border-border pt-4 sm:flex-row sm:items-center sm:justify-between">
            <div className={`flex items-center gap-2 text-xs ${isOverdue ? "text-danger-text" : "text-text-secondary"}`}>
              <CalendarDays className="h-4 w-4" />
              {deadline ? format(deadline, "dd MMM yyyy") : "No deadline"}
              {isOverdue ? <span className="font-medium">· Overdue</span> : null}
            </div>
            <Button
              type="button"
              variant="ghost"
              className="min-h-9 px-3 text-xs"
              onClick={() => onStatusChange(task._id, statusFlow[task.status])}
            >
              Move to {getOption(STATUS_OPTIONS, statusFlow[task.status])?.label}
            </Button>
          </div>
        </div>
      </motion.article>

      <ConfirmDialog
        isOpen={showConfirm}
        onClose={() => setShowConfirm(false)}
        onConfirm={() => {
          onDelete(task);
          setShowConfirm(false);
        }}
        isLoading={isDeleting}
        title="Delete task"
        description={`Are you sure you want to permanently delete "${task.title}"? This action cannot be undone.`}
      />
    </>
  );
}
