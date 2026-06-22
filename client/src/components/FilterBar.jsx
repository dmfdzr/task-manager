import { Search } from "lucide-react";
import { CATEGORY_OPTIONS, PRIORITY_OPTIONS, SORT_OPTIONS, STATUS_OPTIONS } from "../constants/tasks.js";
import Select from "./ui/Select.jsx";

export default function FilterBar({ filters, onChange }) {
  function updateFilter(key, value) {
    onChange({ ...filters, [key]: value });
  }

  return (
    <section className="rounded-xl border border-border bg-surface p-4 shadow-card">
      <div className="grid gap-3 md:grid-cols-[1fr_repeat(4,minmax(140px,160px))]">
        <label className="relative block">
          <span className="sr-only">Search task</span>
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral" />
          <input
            value={filters.search}
            onChange={(event) => updateFilter("search", event.target.value)}
            className="min-h-11 w-full rounded-md border border-border bg-surface py-2 pl-9 pr-3 text-sm outline-none transition placeholder:text-neutral focus:border-primary focus:ring-2 focus:ring-primary-light"
            placeholder="Search by title"
          />
        </label>
        <Select id="status-filter" value={filters.status} onChange={(event) => updateFilter("status", event.target.value)} aria-label="Filter by status">
          <option value="">All Status</option>
          {STATUS_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </Select>
        <Select id="priority-filter" value={filters.priority} onChange={(event) => updateFilter("priority", event.target.value)} aria-label="Filter by priority">
          <option value="">All Priority</option>
          {PRIORITY_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </Select>
        <Select id="category-filter" value={filters.category} onChange={(event) => updateFilter("category", event.target.value)} aria-label="Filter by category">
          <option value="">All Category</option>
          {CATEGORY_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </Select>
        <Select id="sort-filter" value={filters.sort} onChange={(event) => updateFilter("sort", event.target.value)} aria-label="Sort tasks">
          {SORT_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </Select>
      </div>
    </section>
  );
}
