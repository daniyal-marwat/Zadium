import { Toaster } from "@/components/ui/sonner";
import MainLayout from "@/layouts/MainLayout";
import { createRootRoute, Outlet } from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";

export const Route = createRootRoute({
  component: Root,
  notFoundComponent: () => {
    return <div>.....</div>;
  },
});

function Root() {
  return (
    <>
      <MainLayout>
        <Outlet />
      </MainLayout>
      <Toaster position="top-right" />
      <TanStackRouterDevtools />
    </>
  );
}
