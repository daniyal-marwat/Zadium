import Navbar from "@/components/layouts/Navbar";
import type { ReactNode } from "react";

export default function MainLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="flex">
        <main className="flex-1 p-4 sm:p-8">{children}</main>
      </div>
    </div>
  );
}
