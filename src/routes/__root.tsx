import { Toaster } from "@/components/ui/sonner";
import MainLayout from "@/layouts/MainLayout";
import { createRootRoute, Outlet } from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";

export const Route = createRootRoute({
  component: () => (
    <>
      <MainLayout>
        <Outlet />
      </MainLayout>
      <Toaster position="top-right" />
      <TanStackRouterDevtools />
    </>
  ),
  notFoundComponent: () => {
    return <div>.....</div>;
  },
});
