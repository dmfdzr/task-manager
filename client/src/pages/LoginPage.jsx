import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { z } from "zod";
import AuthShell from "../components/AuthShell.jsx";
import Button from "../components/ui/Button.jsx";
import Input from "../components/ui/Input.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { useToast } from "../context/ToastContext.jsx";
import { getApiError } from "../services/api.js";

const loginSchema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(1, "Password is required"),
});

export default function LoginPage() {
  const { isAuthenticated, login } = useAuth();
  const { notify } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";

  const {
    formState: { errors, isSubmitting },
    handleSubmit,
    register,
  } = useForm({ resolver: zodResolver(loginSchema) });

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  async function onSubmit(values) {
    try {
      await login(values);
      notify({ message: "Logged in successfully" });
      navigate(from, { replace: true });
    } catch (error) {
      notify({ type: "error", message: getApiError(error) });
    }
  }

  return (
    <AuthShell title="Welcome back" subtitle="Login to manage your tasks, deadlines, and progress.">
      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
        <Input id="email" type="email" label="Email" autoComplete="email" error={errors.email?.message} {...register("email")} />
        <Input id="password" type="password" label="Password" autoComplete="current-password" error={errors.password?.message} {...register("password")} />
        <Button type="submit" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? "Logging in..." : "Login"}
        </Button>
      </form>
      <p className="mt-5 text-center text-sm text-text-secondary">
        New to Plannr?{" "}
        <Link className="font-medium text-primary-dark hover:text-primary" to="/register">
          Create an account
        </Link>
      </p>
    </AuthShell>
  );
}
