import { Navigate, Route, Routes } from "react-router-dom";
import PageTransition from "./components/PageTransition.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import { ThemeProvider } from "./context/ThemeContext.jsx";
import { ToastProvider } from "./context/ToastContext.jsx";
import DashboardPage from "./pages/DashboardPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";
import SettingsPage from "./pages/SettingsPage.jsx";
import TaskDetailPage from "./pages/TaskDetailPage.jsx";
import TasksPage from "./pages/TasksPage.jsx";
import UpcomingPage from "./pages/UpcomingPage.jsx";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<PageTransition><LoginPage /></PageTransition>} />
      <Route path="/register" element={<PageTransition><RegisterPage /></PageTransition>} />
      <Route element={<ProtectedRoute />}>
        <Route path="/" element={<PageTransition><DashboardPage /></PageTransition>} />
        <Route path="/tasks" element={<PageTransition><TasksPage /></PageTransition>} />
        <Route path="/tasks/:id" element={<PageTransition><TaskDetailPage /></PageTransition>} />
        <Route path="/upcoming" element={<PageTransition><UpcomingPage /></PageTransition>} />
        <Route path="/settings" element={<PageTransition><SettingsPage /></PageTransition>} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <AppRoutes />
      </ToastProvider>
    </ThemeProvider>
  );
}
