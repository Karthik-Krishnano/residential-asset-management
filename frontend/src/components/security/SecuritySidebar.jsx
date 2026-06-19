import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Car,
  Users,
  UserCog,
  Truck,
  ShieldAlert,
  ScrollText,
  BarChart3,
  FileText,
  Settings,
  Puzzle,
  LogOut,
  CheckCircle2,
  ChevronDown,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import Brand from "@/components/Brand";

const NAV = [
  { to: "/security", label: "Dashboard", icon: LayoutDashboard, id: "dashboard", end: true },
  { to: "/security/vehicles", label: "Vehicles", icon: Car, id: "vehicles", caret: true },
  { to: "/security/residents", label: "Residents", icon: UserCog, id: "residents" },
  { to: "/security/visitors", label: "Visitors", icon: Users, id: "visitors", caret: true },
  { to: "/security/vendors", label: "Vendors & Delivery", icon: Truck, id: "vendors" },
  { to: "/security/blacklist", label: "Blacklist", icon: ShieldAlert, id: "blacklist", badge: 3 },
  { to: "/security/access-logs", label: "Access Logs", icon: ScrollText, id: "access-logs" },
  { to: "/security/analytics", label: "Analytics", icon: BarChart3, id: "analytics", caret: true },
  { to: "/security/reports", label: "Reports", icon: FileText, id: "reports" },
  { to: "/security/settings", label: "Settings", icon: Settings, id: "settings" },
  { to: "/security/integrations", label: "Integrations", icon: Puzzle, id: "integrations" },
];

export default function SecuritySidebar({ systemStatus }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <aside
      data-testid="security-sidebar"
      className="hidden lg:flex flex-col fixed top-0 left-0 h-screen w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 z-30"
    >
      {/* Logo */}
      <div className="flex items-center px-6 py-5 border-b border-slate-100 dark:border-slate-800">
        <Brand size={36} />
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-0.5">
        {NAV.map((item) => (
          <NavLink
            key={item.id}
            to={item.to}
            end={item.end}
            data-testid={`sec-nav-${item.id}`}
            className={({ isActive }) =>
              `nav-item ${isActive ? "active" : "text-slate-600"} flex items-center gap-3 px-3 py-2 rounded-lg text-[13px] font-medium`
            }
          >
            <item.icon className="w-[18px] h-[18px]" />
            <span className="flex-1">{item.label}</span>
            {item.badge && (
              <span className="min-w-[20px] h-5 px-1.5 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center">
                {item.badge}
              </span>
            )}
            {item.caret && <ChevronDown className="w-3.5 h-3.5 text-slate-400" />}
          </NavLink>
        ))}
      </nav>

      {/* System Status */}
      <div className="px-4 pb-3">
        <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-2">System Status</div>
          <div className="flex items-center gap-1.5 text-[12px] text-green-700 font-medium mb-2">
            <CheckCircle2 className="w-3.5 h-3.5" />
            {systemStatus?.overall || "All Systems Operational"}
          </div>
          <div className="space-y-1 text-[11px]">
            {(systemStatus?.items || []).map((it) => (
              <div key={it.label} className="flex items-center justify-between">
                <span className="text-slate-500">{it.label}</span>
                <span className="inline-flex items-center gap-1 text-green-600 font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500 pulse-dot" />
                  {it.status}
                </span>
              </div>
            ))}
          </div>
        </div>
        <button
          data-testid="sec-sidebar-logout"
          onClick={() => {
            logout();
            navigate("/login");
          }}
          className="mt-3 w-full inline-flex items-center gap-2 px-3 py-2 rounded-lg text-slate-500 text-xs hover:text-red-600 hover:bg-red-50 transition-colors"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Sign out · {user?.name}</span>
        </button>
        <div className="mt-2 text-[10px] text-slate-400 leading-tight">
          © 2026 Parimitra Technologies<br />All rights reserved.
        </div>
      </div>
    </aside>
  );
}
