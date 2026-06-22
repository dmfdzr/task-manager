import {
  AlertCircle,
  ArrowDown,
  Briefcase,
  CalendarDays,
  CircleCheck,
  CircleDashed,
  Dumbbell,
  GraduationCap,
  Loader,
  Minus,
  Package,
  ShoppingCart,
  UserRound,
} from "lucide-react";

export const STATUS_OPTIONS = [
  { value: "todo", label: "Todo", icon: CircleDashed },
  { value: "in_progress", label: "In Progress", icon: Loader },
  { value: "done", label: "Done", icon: CircleCheck },
];

export const PRIORITY_OPTIONS = [
  { value: "high", label: "High", icon: AlertCircle },
  { value: "medium", label: "Medium", icon: Minus },
  { value: "low", label: "Low", icon: ArrowDown },
];

export const CATEGORY_OPTIONS = [
  { value: "personal", label: "Personal", icon: UserRound },
  { value: "work", label: "Work", icon: Briefcase },
  { value: "study", label: "Study", icon: GraduationCap },
  { value: "health", label: "Health", icon: Dumbbell },
  { value: "shopping", label: "Shopping", icon: ShoppingCart },
  { value: "other", label: "Other", icon: Package },
];

export const SORT_OPTIONS = [
  { value: "-createdAt", label: "Newest" },
  { value: "createdAt", label: "Oldest" },
  { value: "deadline", label: "Deadline soon" },
  { value: "-deadline", label: "Deadline later" },
];

export const STATS = [
  { key: "total", label: "Total Tasks", icon: CalendarDays, tone: "primary" },
  { key: "done", label: "Completed", icon: CircleCheck, tone: "success" },
  { key: "overdue", label: "Overdue", icon: AlertCircle, tone: "danger" },
  { key: "today", label: "Due Today", icon: CalendarDays, tone: "warning" },
];

export function getOption(options, value) {
  return options.find((option) => option.value === value);
}
