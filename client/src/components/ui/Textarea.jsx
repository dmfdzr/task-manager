import { forwardRef } from "react";

const Textarea = forwardRef(function Textarea({ error, label, id, className = "", ...props }, ref) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-medium text-slate-800">
        {label}
      </label>
      <textarea
        ref={ref}
        id={id}
        className={`min-h-28 w-full rounded-md border border-black/10 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition placeholder:text-neutral focus:border-primary focus:ring-2 focus:ring-primary-light ${className}`}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        {...props}
      />
      {error ? (
        <p id={`${id}-error`} className="text-xs text-danger" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
});

export default Textarea;

