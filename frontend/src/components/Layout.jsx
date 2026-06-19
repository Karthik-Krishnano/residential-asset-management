import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "@/components/Sidebar";
import BottomNav from "@/components/BottomNav";
import TopHeader from "@/components/TopHeader";

export default function Layout() {
  const { pathname } = useLocation();
  const isDashboard = pathname === "/";

  return (
    <div className="min-h-screen lg:h-screen lg:overflow-hidden bg-[#F8FAF8]">
      <Sidebar />
      <div className="lg:ml-64 flex flex-col lg:h-screen">
        <TopHeader />
        <main
          data-testid="main-content"
          className={`flex-1 pb-24 lg:pb-0 ${
            isDashboard ? "lg:overflow-hidden" : "lg:overflow-y-auto"
          }`}
        >
          <Outlet />
        </main>
        <BottomNav />
      </div>
    </div>
  );
}
