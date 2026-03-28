import { Toaster } from "@/components/ui/sonner";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { Brain } from "lucide-react";
import { Footer } from "./components/Footer";
import { Navbar } from "./components/Navbar";
import { useInternetIdentity } from "./hooks/useInternetIdentity";
import Dashboard from "./pages/Dashboard";
import Interview from "./pages/Interview";
import Landing from "./pages/Landing";
import LoginPage from "./pages/LoginPage";
import Profile from "./pages/Profile";
import Results from "./pages/Results";

function AuthGuard({ children }: { children: React.ReactNode }) {
  const { identity, isInitializing } = useInternetIdentity();
  if (isInitializing) {
    return (
      <div className="min-h-screen bg-navy-gradient flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 rounded-2xl bg-primary/20 flex items-center justify-center mx-auto mb-4 animate-pulse">
            <Brain className="w-7 h-7 text-primary" />
          </div>
          <p className="text-muted-foreground text-sm">Loading...</p>
        </div>
      </div>
    );
  }
  if (!identity) return <LoginPage />;
  return <>{children}</>;
}

function Layout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

function ProtectedLayout() {
  return (
    <AuthGuard>
      <Layout />
    </AuthGuard>
  );
}

const rootRoute = createRootRoute({
  component: () => <Outlet />,
});

const protectedLayout = createRoute({
  getParentRoute: () => rootRoute,
  id: "protected",
  component: ProtectedLayout,
});

const landingRoute = createRoute({
  getParentRoute: () => protectedLayout,
  path: "/",
  component: Landing,
});

const profileRoute = createRoute({
  getParentRoute: () => protectedLayout,
  path: "/profile",
  component: Profile,
});

const interviewRoute = createRoute({
  getParentRoute: () => protectedLayout,
  path: "/interview",
  component: Interview,
});

const resultsRoute = createRoute({
  getParentRoute: () => protectedLayout,
  path: "/results/$sessionId",
  component: Results,
});

const dashboardRoute = createRoute({
  getParentRoute: () => protectedLayout,
  path: "/dashboard",
  component: Dashboard,
});

const routeTree = rootRoute.addChildren([
  protectedLayout.addChildren([
    landingRoute,
    profileRoute,
    interviewRoute,
    resultsRoute,
    dashboardRoute,
  ]),
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <>
      <RouterProvider router={router} />
      <Toaster richColors position="top-right" />
    </>
  );
}
