const variants = {
  primary: "bg-primary text-white hover:bg-primary-dark focus-visible:ring-primary",
  outline: "border border-primary text-primary hover:bg-primary-light focus-visible:ring-primary",
  ghost: "text-slate-700 hover:bg-slate-100 focus-visible:ring-slate-300",
  danger: "bg-danger text-white hover:bg-danger-text focus-visible:ring-danger",
};

export default function Button({ children, className = "", icon: Icon, variant = "primary", ...props }) {
  return (
    <button
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 ${variants[variant]} ${className}`}
      {...props}
    >
      {Icon ? <Icon className="h-4 w-4" aria-hidden="true" /> : null}
      {children}
    </button>
  );
}
