import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function ProtectedRoute() {
  const { isAuthenticated, isBootstrapping } = useAuth();
  const location = useLocation();

  if (isBootstrapping) {
    return (
      <main className="grid min-h-dvh place-items-center bg-[#f8f7fb]">
        <div className="rounded-lg border border-black/10 bg-white px-5 py-4 text-sm text-slate-600 shadow-soft">
          Loading Plannr...
        </div>
      </main>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return <Outlet />;
}
