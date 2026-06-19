import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Bell, ChevronDown, Clock, CloudSun } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import api from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import { BrandMark } from "@/components/Brand";
import ThemeToggle from "@/components/ThemeToggle";

function useClock() {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(id);
  }, []);
  return now;
}

function formatTime(d) {
  return d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", hour12: true });
}
function formatDate(d) {
  return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric", weekday: "short" });
}

export default function TopHeader({ subtitle = "Resident Portal", showProperty = true }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const now = useClock();
  const [weather, setWeather] = useState({ temp_c: 29, condition: "Partly Cloudy" });
  const [notifs, setNotifs] = useState([]);

  useEffect(() => {
    api.get("/weather").then((r) => setWeather(r.data)).catch(() => {});
    api.get("/notifications").then((r) => setNotifs(r.data)).catch(() => {});
  }, []);

  const unread = notifs.filter((n) => n.unread).length;

  return (
    <header
      data-testid="top-header"
      className="sticky top-0 z-20 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800"
    >
      <div className="flex items-center justify-between gap-3 px-4 lg:px-8 h-16 lg:h-20">
        {/* Left: Mobile logo / Desktop property */}
        <div className="flex items-center gap-3 min-w-0">
          {/* Mobile logo */}
          <div className="flex items-center gap-2 lg:hidden">
            <BrandMark size={36} />
            <div className="min-w-0">
              <div className="font-display font-bold text-base text-slate-900 dark:text-slate-100 leading-tight">Parimitra</div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400 leading-tight">{subtitle}</div>
            </div>
          </div>

          {/* Desktop property selector */}
          {showProperty && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  data-testid="property-selector"
                  className="hidden lg:flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-slate-100 transition-colors text-left"
                >
                  <div>
                    <div className="font-display font-semibold text-slate-900 text-base leading-tight">
                      {user?.property}
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">{subtitle}</div>
                  </div>
                  <ChevronDown className="w-4 h-4 text-slate-400" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-64">
                <DropdownMenuLabel>Switch property</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="font-medium">
                  Green Meadows Apartment
                </DropdownMenuItem>
                <DropdownMenuItem disabled>+ Add property</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>

        {/* Right cluster */}
        <div className="flex items-center gap-2 lg:gap-4">
          {/* Theme toggle */}
          <ThemeToggle />

          {/* Weather (desktop) */}
          <div className="hidden lg:flex items-center gap-2 px-2 py-1.5">
            <CloudSun className="w-7 h-7 text-amber-500" />
            <div>
              <div className="text-sm font-semibold text-slate-900 leading-tight">{weather.temp_c}°C</div>
              <div className="text-[11px] text-slate-500 leading-tight">{weather.condition}</div>
            </div>
          </div>
          <div className="hidden lg:block w-px h-8 bg-slate-200" />

          {/* Time (desktop) */}
          <div className="hidden lg:flex items-center gap-2 px-3 py-1.5">
            <Clock className="w-6 h-6 text-slate-400" />
            <div>
              <div className="text-sm font-semibold text-slate-900 leading-tight">{formatTime(now)}</div>
              <div className="text-[11px] text-slate-500 leading-tight">{formatDate(now)}</div>
            </div>
          </div>

          {/* Notifications */}
          <Popover>
            <PopoverTrigger asChild>
              <button
                data-testid="notifications-btn"
                className="relative w-10 h-10 rounded-full hover:bg-slate-100 flex items-center justify-center transition-colors"
              >
                <Bell className="w-5 h-5 text-slate-700" />
                {unread > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center px-1 pulse-dot">
                    {unread}
                  </span>
                )}
              </button>
            </PopoverTrigger>
            <PopoverContent align="end" className="w-80 p-0">
              <div className="px-4 py-3 border-b border-slate-100">
                <div className="font-display font-semibold text-slate-900">Notifications</div>
                <div className="text-xs text-slate-500">{unread} unread</div>
              </div>
              <div className="max-h-80 overflow-y-auto">
                {notifs.length === 0 && (
                  <div className="px-4 py-6 text-sm text-slate-500 text-center">No notifications</div>
                )}
                {notifs.map((n) => (
                  <div
                    key={n.id}
                    data-testid={`notification-${n.id}`}
                    className={`px-4 py-3 border-b border-slate-50 hover:bg-slate-50 ${n.unread ? "bg-green-50/40" : ""}`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`w-2 h-2 mt-2 rounded-full ${n.unread ? "bg-green-500" : "bg-slate-300"}`} />
                      <div className="flex-1 min-w-0">
                        <div className="text-sm text-slate-800">{n.title}</div>
                        <div className="text-[11px] text-slate-400 mt-0.5">{n.time}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </PopoverContent>
          </Popover>

          {/* User avatar */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                data-testid="user-menu-btn"
                className="flex items-center gap-2 px-1.5 py-1.5 rounded-full hover:bg-slate-100 transition-colors"
              >
                <img
                  src={user?.avatar}
                  alt={user?.name}
                  className="w-9 h-9 rounded-full object-cover ring-2 ring-white shadow-sm"
                />
                <div className="hidden lg:block text-left pr-1">
                  <div className="text-sm font-semibold text-slate-900 dark:text-slate-100 leading-tight">{user?.name}</div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 leading-tight">
                    {user?.role === "security"
                      ? `${user?.designation || "Security"} · ${user?.gate || ""}`
                      : `Flat ${user?.flat}, ${user?.tower}`}
                  </div>
                </div>
                <ChevronDown className="hidden lg:block w-4 h-4 text-slate-400" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-52">
              <DropdownMenuLabel className="text-xs text-slate-500">Signed in as</DropdownMenuLabel>
              <DropdownMenuLabel className="-mt-2 font-semibold">{user?.name}</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => navigate(user?.role === "security" ? "/security/profile" : "/profile")} data-testid="menu-profile">
                My Profile
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => navigate("/support")} data-testid="menu-support">
                Support
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                data-testid="menu-logout"
                className="text-red-600 focus:text-red-700"
                onClick={() => {
                  logout();
                  navigate("/login");
                }}
              >
                Sign out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
