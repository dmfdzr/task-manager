import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { KeyRound, LogOut, ShieldCheck, User } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import AppLayout from "../components/AppLayout.jsx";
import Button from "../components/ui/Button.jsx";
import ConfirmDialog from "../components/ui/ConfirmDialog.jsx";
import Input from "../components/ui/Input.jsx";
import Modal from "../components/ui/Modal.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { useToast } from "../context/ToastContext.jsx";
import { getApiError } from "../services/api.js";
import { deleteAccount, updatePassword, updateProfile } from "../services/authService.js";

const passwordSchema = z
  .object({
    currentPassword: z.string().min(1, "Current password is required"),
    newPassword: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string().min(1, "Please confirm your new password"),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

const profileSchema = z.object({
  name: z.string().min(1, "Name is required").max(50),
  email: z.string().email("Valid email is required"),
});

export default function SettingsPage() {
  const { user, setUser, logout } = useAuth();
  const { notify } = useToast();
  const queryClient = useQueryClient();
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const profileForm = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: user?.name || "",
      email: user?.email || "",
    },
  });

  const passwordForm = useForm({
    resolver: zodResolver(passwordSchema),
  });

  const profileMutation = useMutation({
    mutationFn: updateProfile,
    onSuccess: (updatedUser) => {
      setUser(updatedUser);
      profileForm.reset({ name: updatedUser.name, email: updatedUser.email });
      notify({ message: "Profile updated successfully" });
    },
    onError: (error) => notify({ type: "error", message: getApiError(error) }),
  });

  const passwordMutation = useMutation({
    mutationFn: updatePassword,
    onSuccess: () => {
      notify({ message: "Password updated successfully" });
      passwordForm.reset();
    },
    onError: (error) => notify({ type: "error", message: getApiError(error) }),
  });

  const deleteMutation = useMutation({
    mutationFn: deleteAccount,
    onSuccess: () => {
      notify({ message: "Account deleted successfully" });
      queryClient.clear();
      logout();
    },
    onError: (error) => notify({ type: "error", message: getApiError(error) }),
  });

  function onProfileSubmit(values) {
    profileMutation.mutate(values);
  }

  function onPasswordSubmit(values) {
    passwordMutation.mutate(values);
  }

  function handleDeleteAccount() {
    deleteMutation.mutate();
  }

  return (
    <AppLayout>
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
        <header>
          <h1 className="text-2xl font-medium text-text">Settings</h1>
          <p className="mt-2 text-sm leading-6 text-text-secondary">Manage your account preferences and security.</p>
        </header>

        {/* Profile Form */}
        <section className="rounded-xl border border-border bg-surface p-5 shadow-card">
          <div className="flex items-center justify-between border-b border-border pb-4">
            <div className="flex items-center gap-3">
              <User className="h-4 w-4 text-primary" />
              <h2 className="text-[15px] font-medium text-text">Profile</h2>
            </div>
            {user?.role === "admin" && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-10 px-2.5 py-0.5 text-xs font-medium text-primary-dark">
                <ShieldCheck className="h-3.5 w-3.5" />
                Admin
              </span>
            )}
          </div>
          <form className="mt-4 space-y-4" onSubmit={profileForm.handleSubmit(onProfileSubmit)}>
            <div className="grid gap-4 sm:grid-cols-2">
              <Input
                id="name"
                type="text"
                label="Name"
                error={profileForm.formState.errors.name?.message}
                {...profileForm.register("name")}
              />
              <Input
                id="email"
                type="email"
                label="Email"
                error={profileForm.formState.errors.email?.message}
                {...profileForm.register("email")}
              />
            </div>
            <div className="flex justify-end pt-1">
              <Button type="submit" disabled={profileMutation.isPending || !profileForm.formState.isDirty}>
                {profileMutation.isPending ? "Saving..." : "Update Profile"}
              </Button>
            </div>
          </form>
        </section>

        {/* Change password */}
        <section className="rounded-xl border border-border bg-surface p-5 shadow-card">
          <div className="flex items-center gap-3 border-b border-border pb-4">
            <KeyRound className="h-4 w-4 text-primary" />
            <h2 className="text-[15px] font-medium text-text">Change Password</h2>
          </div>
          <form className="mt-4 space-y-4" onSubmit={passwordForm.handleSubmit(onPasswordSubmit)}>
            <Input
              id="currentPassword"
              type="password"
              label="Current Password"
              autoComplete="current-password"
              error={passwordForm.formState.errors.currentPassword?.message}
              {...passwordForm.register("currentPassword")}
            />
            <Input
              id="newPassword"
              type="password"
              label="New Password"
              autoComplete="new-password"
              error={passwordForm.formState.errors.newPassword?.message}
              {...passwordForm.register("newPassword")}
            />
            <Input
              id="confirmPassword"
              type="password"
              label="Confirm New Password"
              autoComplete="new-password"
              error={passwordForm.formState.errors.confirmPassword?.message}
              {...passwordForm.register("confirmPassword")}
            />
            <div className="flex justify-end pt-1">
              <Button type="submit" disabled={passwordMutation.isPending}>
                {passwordMutation.isPending ? "Saving..." : "Update Password"}
              </Button>
            </div>
          </form>
        </section>

        {/* Danger zone */}
        <section className="rounded-xl border border-danger-20 bg-danger-light-30 p-5">
          <div className="flex items-center gap-3 border-b border-danger-10 pb-4">
            <LogOut className="h-4 w-4 text-danger" />
            <h2 className="text-[15px] font-medium text-text">Danger Zone</h2>
          </div>
          
          <div className="mt-4 space-y-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-medium text-text">Sign out of Plannr</p>
                <p className="mt-0.5 text-xs text-text-secondary">You will be redirected to the login page.</p>
              </div>
              <Button type="button" variant="outline" icon={LogOut} onClick={() => setShowLogoutConfirm(true)}>
                Logout
              </Button>
            </div>
            
            <div className="h-px w-full bg-danger-10" />
            
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-medium text-text">Delete Account</p>
                <p className="mt-0.5 text-xs text-text-secondary">Permanently delete your account and all your tasks.</p>
              </div>
              <Button type="button" variant="danger" onClick={() => setShowDeleteConfirm(true)}>
                Delete Account
              </Button>
            </div>
          </div>
        </section>
      </div>

      <ConfirmDialog
        isOpen={showDeleteConfirm}
        onClose={() => setShowDeleteConfirm(false)}
        onConfirm={handleDeleteAccount}
        isLoading={deleteMutation.isPending}
        title="Delete Account"
        description="Are you absolutely sure you want to delete your account? This action cannot be undone and all your tasks will be permanently removed."
      />

      <Modal isOpen={showLogoutConfirm} onClose={() => setShowLogoutConfirm(false)} title="Logout">
        <div className="flex flex-col gap-5">
          <p className="text-sm leading-6 text-text-secondary">
            Are you sure you want to logout? You will need to sign in again to access your tasks.
          </p>
          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <Button type="button" variant="ghost" onClick={() => setShowLogoutConfirm(false)}>
              Cancel
            </Button>
            <Button type="button" variant="danger" onClick={logout}>
              Logout
            </Button>
          </div>
        </div>
      </Modal>
    </AppLayout>
  );
}
