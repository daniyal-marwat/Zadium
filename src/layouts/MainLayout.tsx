import Navbar from "@/components/layouts/Navbar";
import AppSidebar from "@/components/layouts/Sidebar";
import { SidebarContextProvider } from "@/provider/SidebarProvider";
import type { ReactNode } from "react";

export default function MainLayout({ children }: { children: ReactNode }) {
  return (
    <div className="h-screen flex flex-col">
      <SidebarContextProvider>
        <Navbar />
        <div className="grid grid-cols-[auto_1fr] h-full overflow-hidden relative">
          <div>
            <AppSidebar />
          </div>
          <main className="overflow-y-auto p-2 sm:p-4">{children}</main>
        </div>
      </SidebarContextProvider>
    </div>
  );
}
