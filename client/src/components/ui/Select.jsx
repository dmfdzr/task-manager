import { forwardRef } from "react";

const Select = forwardRef(function Select({ children, error, label, id, className = "", ...props }, ref) {
  return (
    <div className="space-y-1.5">
      {label ? (
        <label htmlFor={id} className="block text-sm font-medium text-slate-800">
          {label}
        </label>
      ) : null}
      <select
        ref={ref}
        id={id}
        className={`min-h-11 w-full rounded-md border border-black/10 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary-light ${className}`}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        {...props}
      >
        {children}
      </select>
      {error ? (
        <p id={`${id}-error`} className="text-xs text-danger" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
});

export default Select;

