import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';
import { Sidebar } from './Sidebar';
import { Navbar } from './Navbar';
import { useUiStore } from '@/store/uiStore';
import { cn } from '@/utils/helpers';

// ── ProtectedRoute ────────────────────────────────────────────────────────────
export function ProtectedRoute() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  return <Outlet />;
}

// ── PublicRoute (redirect to dashboard if already logged in) ──────────────────
export function PublicRoute() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  if (isAuthenticated) return <Navigate to="/dashboard" replace />;
  return <Outlet />;
}

// ── Page title map ────────────────────────────────────────────────────────────
const PAGE_TITLES: Record<string, string> = {
  '/dashboard':  'Dashboard',
  '/workouts':   'Workouts',
  '/nutrition':  'Nutrition',
  '/progress':   'Progress',
  '/profile':    'My Profile',
};

// ── AppLayout ─────────────────────────────────────────────────────────────────
export function AppLayout() {
  const sidebarOpen = useUiStore((s) => s.sidebarOpen);
  const location = useLocation();
  const title = PAGE_TITLES[location.pathname] ?? 'FitTrack';

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">
      <Sidebar />
      <div
        className={cn(
          'flex flex-1 flex-col overflow-hidden transition-all duration-300',
          sidebarOpen ? 'lg:ml-0' : ''
        )}
      >
        <Navbar title={title} />
        <main className="flex-1 overflow-y-auto p-4 lg:p-6 animate-fade-in">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
