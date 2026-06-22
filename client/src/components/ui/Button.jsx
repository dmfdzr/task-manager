const variants = {
  primary:
    "bg-primary text-white hover:bg-primary-hover active:scale-[0.97] focus-visible:ring-primary/50",
  outline:
    "border border-primary text-primary hover:bg-primary-light active:scale-[0.97] focus-visible:ring-primary/50",
  ghost:
    "text-neutral hover:bg-hover active:scale-[0.97] focus-visible:ring-slate-300",
  danger:
    "bg-danger text-white hover:bg-red-600 active:scale-[0.97] focus-visible:ring-danger/50",
};

export default function Button({ children, className = "", icon: Icon, variant = "primary", ...props }) {
  return (
    <button
      className={`inline-flex min-h-11 items-center justify-center gap-1.5 rounded-md px-4 py-2 text-sm font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className}`}
      {...props}
    >
      {Icon ? <Icon className="h-4 w-4" aria-hidden="true" /> : null}
      {children}
    </button>
  );
}
