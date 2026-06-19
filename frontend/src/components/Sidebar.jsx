import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Car,
  Users,
  ClipboardCheck,
  Truck,
  ScrollText,
  BellRing,
  Sparkles,
  LifeBuoy,
  Building2,
  ArrowRight,
  LogOut,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import Brand from "@/components/Brand";

const NAV = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard, id: "dashboard" },
  { to: "/vehicles", label: "My Vehicles", icon: Car, id: "vehicles" },
  { to: "/visitors", label: "My Visitors", icon: Users, id: "visitors" },
  { to: "/pre-approvals", label: "My Pre-Approvals", icon: ClipboardCheck, id: "pre-approvals" },
  { to: "/deliveries", label: "My Deliveries", icon: Truck, id: "deliveries" },
  { to: "/access-logs", label: "Access Logs", icon: ScrollText, id: "access-logs" },
  { to: "/notices", label: "Notices & Alerts", icon: BellRing, id: "notices", dot: true },
  { to: "/amenities", label: "Amenities", icon: Sparkles, id: "amenities" },
  { to: "/support", label: "Support", icon: LifeBuoy, id: "support" },
];

export default function Sidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <aside
      data-testid="sidebar"
      className="hidden lg:flex flex-col fixed top-0 left-0 h-screen w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 z-30"
    >
      {/* Logo */}
      <div className="flex items-center px-6 py-5 border-b border-slate-100 dark:border-slate-800">
        <Brand size={36} />
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {NAV.map((item) => (
          <NavLink
            key={item.id}
            to={item.to}
            end={item.to === "/"}
            data-testid={`sidebar-nav-${item.id}`}
            className={({ isActive }) =>
              `nav-item ${isActive ? "active" : "text-slate-600"} flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium`
            }
          >
            <item.icon className="w-[18px] h-[18px]" />
            <span className="flex-1">{item.label}</span>
            {item.dot && <span className="w-1.5 h-1.5 rounded-full bg-red-500 pulse-dot" />}
          </NavLink>
        ))}
      </nav>

      {/* Residence Card */}
      <div className="px-4 pb-4">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-gradient-to-br from-green-50 to-white dark:from-green-500/10 dark:to-slate-900 p-4">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-lg bg-green-600/10 flex items-center justify-center">
              <Building2 className="w-4 h-4 text-green-700" />
            </div>
            <span className="text-sm font-semibold text-slate-900">My Residence</span>
          </div>
          <div className="text-sm font-semibold text-slate-900">
            Flat {user?.flat}, {user?.tower}
          </div>
          <div className="text-xs text-slate-500 mt-1">{user?.property}</div>
          <button
            data-testid="sidebar-view-profile-btn"
            onClick={() => navigate("/profile")}
            className="mt-3 w-full inline-flex items-center justify-between gap-2 px-3 py-2 rounded-lg border border-green-600 text-green-700 text-sm font-medium hover:bg-green-50 transition-colors"
          >
            <span>View Profile</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
        <button
          data-testid="sidebar-logout-btn"
          onClick={() => {
            logout();
            navigate("/login");
          }}
          className="mt-3 w-full inline-flex items-center gap-2 px-3 py-2 rounded-lg text-slate-500 text-xs hover:text-red-600 hover:bg-red-50 transition-colors"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Sign out</span>
        </button>
      </div>
    </aside>
  );
}
