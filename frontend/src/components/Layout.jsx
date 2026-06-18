import { Outlet } from "react-router-dom";
import Sidebar from "@/components/Sidebar";
import BottomNav from "@/components/BottomNav";
import TopHeader from "@/components/TopHeader";

export default function Layout() {
  return (
    <div className="min-h-screen bg-[#F8FAF8]">
      <Sidebar />
      <div className="lg:ml-64 flex flex-col min-h-screen">
        <TopHeader />
        <main data-testid="main-content" className="flex-1 pb-24 lg:pb-12">
          <Outlet />
        </main>
        <BottomNav />
      </div>
    </div>
  );
}
