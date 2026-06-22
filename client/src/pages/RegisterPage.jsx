import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import { Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { z } from "zod";
import AuthShell from "../components/AuthShell.jsx";
import Button from "../components/ui/Button.jsx";
import Input from "../components/ui/Input.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { useToast } from "../context/ToastContext.jsx";
import { getApiError } from "../services/api.js";

const registerSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(50, "Name must be 50 characters or less"),
  email: z.string().email("Enter a valid email"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export default function RegisterPage() {
  const { isAuthenticated, register: registerAccount } = useAuth();
  const { notify } = useToast();
  const navigate = useNavigate();

  const {
    formState: { errors, isSubmitting },
    handleSubmit,
    register,
  } = useForm({ resolver: zodResolver(registerSchema) });

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  async function onSubmit(values) {
    try {
      await registerAccount(values);
      notify({ message: "Account created successfully" });
      navigate("/", { replace: true });
    } catch (error) {
      notify({ type: "error", message: getApiError(error) });
    }
  }

  return (
    <AuthShell title="Create your account" subtitle="Start organizing tasks with categories, priority, and deadlines.">
      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
        <Input id="name" label="Name" autoComplete="name" error={errors.name?.message} {...register("name")} />
        <Input id="email" type="email" label="Email" autoComplete="email" error={errors.email?.message} {...register("email")} />
        <Input id="password" type="password" label="Password" autoComplete="new-password" error={errors.password?.message} {...register("password")} />
        <Button type="submit" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? "Creating account..." : "Create account"}
        </Button>
      </form>
      <p className="mt-5 text-center text-sm text-text-secondary">
        Already have an account?{" "}
        <Link className="font-medium text-primary-dark hover:text-primary" to="/login">
          Login
        </Link>
      </p>

      {/* Loading overlay */}
      <AnimatePresence>
        {isSubmitting && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-3 bg-[rgba(0,0,0,0.4)] backdrop-blur-sm"
          >
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <p className="text-sm font-medium text-text-secondary">Creating account...</p>
          </motion.div>
        )}
      </AnimatePresence>
    </AuthShell>
  );
}
