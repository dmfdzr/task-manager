import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { CATEGORY_OPTIONS, PRIORITY_OPTIONS, STATUS_OPTIONS } from "../constants/tasks.js";
import Button from "./ui/Button.jsx";
import Input from "./ui/Input.jsx";
import Select from "./ui/Select.jsx";
import Textarea from "./ui/Textarea.jsx";

const taskSchema = z.object({
  title: z.string().trim().min(1, "Title is required").max(100, "Title must be 100 characters or less"),
  description: z.string().max(500, "Description must be 500 characters or less").optional(),
  status: z.enum(["todo", "in_progress", "done"]),
  priority: z.enum(["low", "medium", "high"]),
  category: z.enum(["personal", "work", "study", "health", "shopping", "other"]),
  deadline: z.string().optional(),
});

const defaultValues = {
  title: "",
  description: "",
  status: "todo",
  priority: "medium",
  category: "personal",
  deadline: "",
};

function toInputDate(value) {
  if (!value) return "";
  return new Date(value).toISOString().slice(0, 10);
}

export default function TaskForm({ initialTask, isSubmitting, onCancel, onSubmit }) {
  const {
    formState: { errors },
    handleSubmit,
    register,
    reset,
  } = useForm({
    resolver: zodResolver(taskSchema),
    defaultValues,
  });

  useEffect(() => {
    if (initialTask) {
      reset({
        title: initialTask.title || "",
        description: initialTask.description || "",
        status: initialTask.status || "todo",
        priority: initialTask.priority || "medium",
        category: initialTask.category || "personal",
        deadline: toInputDate(initialTask.deadline),
      });
    } else {
      reset(defaultValues);
    }
  }, [initialTask, reset]);

  return (
    <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
      <Input id="title" label="Title" placeholder="Write the task title" error={errors.title?.message} {...register("title")} />
      <Textarea id="description" label="Description" placeholder="Add useful context" error={errors.description?.message} {...register("description")} />
      <div className="grid gap-4 sm:grid-cols-3">
        <Select id="status" label="Status" error={errors.status?.message} {...register("status")}>
          {STATUS_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </Select>
        <Select id="priority" label="Priority" error={errors.priority?.message} {...register("priority")}>
          {PRIORITY_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </Select>
        <Select id="category" label="Category" error={errors.category?.message} {...register("category")}>
          {CATEGORY_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </Select>
      </div>
      <Input id="deadline" type="date" label="Deadline" error={errors.deadline?.message} {...register("deadline")} />
      <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
        <Button type="button" variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Saving..." : initialTask ? "Save changes" : "Create task"}
        </Button>
      </div>
    </form>
  );
}
