import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Car,
  Users,
  Truck,
  MoreHorizontal,
  ClipboardCheck,
  ScrollText,
  BellRing,
  Sparkles,
  LifeBuoy,
  User as UserIcon,
  LogOut,
} from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useAuth } from "@/context/AuthContext";

const PRIMARY = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard, id: "dashboard" },
  { to: "/vehicles", label: "Vehicles", icon: Car, id: "vehicles" },
  { to: "/visitors", label: "Visitors", icon: Users, id: "visitors" },
  { to: "/deliveries", label: "Deliveries", icon: Truck, id: "deliveries" },
];

const MORE = [
  { to: "/pre-approvals", label: "My Pre-Approvals", icon: ClipboardCheck },
  { to: "/access-logs", label: "Access Logs", icon: ScrollText },
  { to: "/notices", label: "Notices & Alerts", icon: BellRing },
  { to: "/amenities", label: "Amenities", icon: Sparkles },
  { to: "/support", label: "Support", icon: LifeBuoy },
  { to: "/profile", label: "My Profile", icon: UserIcon },
];

export default function BottomNav() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  return (
    <nav
      data-testid="bottom-nav"
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 glass border-t border-slate-200"
    >
      <div className="flex items-center justify-around px-2 py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
        {PRIMARY.map((item) => (
          <NavLink
            key={item.id}
            to={item.to}
            end={item.to === "/"}
            data-testid={`bottom-nav-${item.id}`}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center gap-1 px-2 py-1.5 rounded-lg flex-1 ${
                isActive ? "text-green-700" : "text-slate-500"
              }`
            }
          >
            {({ isActive }) => (
              <>
                <item.icon className={`w-5 h-5 ${isActive ? "stroke-[2.4]" : ""}`} />
                <span className={`text-[11px] ${isActive ? "font-semibold" : ""}`}>{item.label}</span>
              </>
            )}
          </NavLink>
        ))}

        <Sheet>
          <SheetTrigger asChild>
            <button
              data-testid="bottom-nav-more"
              className="flex flex-col items-center justify-center gap-1 px-2 py-1.5 rounded-lg flex-1 text-slate-500"
            >
              <MoreHorizontal className="w-5 h-5" />
              <span className="text-[11px]">More</span>
            </button>
          </SheetTrigger>
          <SheetContent side="bottom" className="rounded-t-3xl">
            <SheetHeader>
              <SheetTitle className="font-display text-left">More</SheetTitle>
            </SheetHeader>
            <div className="grid grid-cols-2 gap-3 mt-4">
              {MORE.map((m) => (
                <NavLink
                  key={m.to}
                  to={m.to}
                  data-testid={`more-nav-${m.to.replace("/", "")}`}
                  className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 bg-white hover:bg-slate-50"
                >
                  <div className="w-9 h-9 rounded-lg bg-green-50 flex items-center justify-center">
                    <m.icon className="w-4 h-4 text-green-700" />
                  </div>
                  <span className="text-sm font-medium text-slate-800">{m.label}</span>
                </NavLink>
              ))}
              <button
                data-testid="more-nav-logout"
                onClick={() => {
                  logout();
                  navigate("/login");
                }}
                className="col-span-2 flex items-center justify-center gap-2 p-3 rounded-xl border border-red-200 bg-red-50 text-red-600 hover:bg-red-100"
              >
                <LogOut className="w-4 h-4" />
                <span className="text-sm font-semibold">Sign out</span>
              </button>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  );
}
