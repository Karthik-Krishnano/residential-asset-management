import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import api from "@/lib/api";
import SecuritySidebar from "@/components/security/SecuritySidebar";
import SecurityBottomNav from "@/components/security/SecurityBottomNav";
import TopHeader from "@/components/TopHeader";

export default function SecurityLayout() {
  const { pathname } = useLocation();
  const isDashboard = pathname === "/security";
  const [systemStatus, setSystemStatus] = useState(null);

  useEffect(() => {
    api.get("/security/system-status").then((r) => setSystemStatus(r.data)).catch(() => {});
  }, []);

  return (
    <div className="min-h-screen lg:h-screen lg:overflow-hidden bg-[#F8FAF8]">
      <SecuritySidebar systemStatus={systemStatus} />
      <div className="lg:ml-64 flex flex-col lg:h-screen">
        <TopHeader subtitle="Main Gate" />
        <main
          data-testid="security-main-content"
          className={`flex-1 pb-24 lg:pb-0 ${
            isDashboard ? "lg:overflow-hidden" : "lg:overflow-y-auto"
          }`}
        >
          <Outlet />
        </main>
        <SecurityBottomNav />
      </div>
    </div>
  );
}
