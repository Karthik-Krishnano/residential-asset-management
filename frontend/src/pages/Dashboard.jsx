import { useEffect, useState } from "react";
import { Hand } from "lucide-react";
import api from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import StatCard from "@/components/StatCard";
import QuickActionCard from "@/components/QuickActionCard";
import CitySkyline from "@/components/CitySkyline";

function WelcomeBanner({ user }) {
  return (
    <div
      data-testid="welcome-banner"
      className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-emerald-700 via-green-700 to-emerald-800 text-white p-6 sm:p-7 fade-up"
    >
      <div className="absolute inset-0 grain opacity-30 pointer-events-none" />
      <div className="relative flex items-center justify-between gap-4">
        <div className="min-w-0">
          <div className="text-green-100/90 text-sm">Welcome back,</div>
          <div className="font-display font-bold text-2xl sm:text-3xl mt-1 flex items-center gap-2">
            <span className="truncate">{user?.name}</span>
            <Hand className="w-6 h-6 text-amber-200" />
          </div>
          <div className="text-green-50/80 mt-1.5 text-sm">
            Flat {user?.flat}, {user?.tower}
          </div>
        </div>
        <img
          src="https://images.unsplash.com/photo-1551361415-69c87624334f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NjY2NjV8MHwxfHNlYXJjaHwzfHxhcGFydG1lbnQlMjBidWlsZGluZyUyMG1vZGVybnxlbnwwfHx8fDE3ODE3ODk3NTJ8MA&ixlib=rb-4.1.0&q=80&w=500"
          alt=""
          className="hidden sm:block w-40 h-28 sm:w-52 sm:h-32 object-cover rounded-xl ring-1 ring-white/20"
        />
      </div>
    </div>
  );
}

export default function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState([]);
  const [actions, setActions] = useState([]);

  useEffect(() => {
    api.get("/dashboard/stats").then((r) => setStats(r.data)).catch(() => {});
    api.get("/dashboard/quick-actions").then((r) => setActions(r.data)).catch(() => {});
  }, []);

  return (
    <div className="lg:h-full flex flex-col lg:overflow-hidden">
      {/* Main content area */}
      <div className="px-4 sm:px-6 lg:px-8 py-5 lg:py-5 flex flex-col gap-4 lg:gap-4">
        {/* Mobile welcome */}
        <div className="lg:hidden">
          <WelcomeBanner user={user} />
        </div>

        {/* Stats */}
        <div
          data-testid="stats-grid"
          className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4"
        >
          {stats.map((s, i) => (
            <StatCard key={s.id} stat={s} index={i} />
          ))}
        </div>

        {/* Quick Actions */}
        <section>
          <div className="mb-3">
            <h2 className="font-display font-bold text-xl lg:text-xl xl:text-2xl text-slate-900">Quick Actions</h2>
            <p className="text-[12px] xl:text-[13px] text-slate-500 mt-0.5">
              Manage your requests, track activities and stay connected with your community.
            </p>
          </div>
          <div
            data-testid="quick-actions-grid"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 lg:gap-4"
          >
            {actions.map((a, i) => (
              <QuickActionCard key={a.id} action={a} index={i} compact />
            ))}
          </div>
        </section>
      </div>

      {/* Spacer (desktop): pushes skyline to bottom of viewport */}
      <div className="hidden lg:block flex-1 min-h-0" />

      {/* Footer skyline (desktop) */}
      <div className="hidden lg:flex flex-col shrink-0">
        <CitySkyline className="h-[70px] xl:h-[90px]" />
        <div className="flex items-center justify-between px-8 py-2 bg-white border-t border-slate-100 text-[11px] text-slate-500">
          <span>© 2026 Parimitra Technologies · All rights reserved.</span>
          <span className="flex items-center gap-4">
            <a className="hover:text-slate-800" href="#">Privacy Policy</a>
            <a className="hover:text-slate-800" href="#">Terms of Service</a>
            <a className="hover:text-slate-800" href="#">Support</a>
            <a className="hover:text-slate-800" href="#">Contact Us</a>
          </span>
        </div>
      </div>

      {/* Mobile footer skyline */}
      <div className="lg:hidden px-4 pb-2 mt-2">
        <CitySkyline className="h-[140px] rounded-2xl" />
        <div className="mt-3 text-center text-[11px] text-slate-400">
          © 2026 Parimitra Technologies · All rights reserved.
        </div>
      </div>
    </div>
  );
}
