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
      className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-emerald-700 via-green-700 to-emerald-800 text-white p-6 sm:p-8 fade-up"
    >
      <div className="absolute inset-0 grain opacity-30 pointer-events-none" />
      <div className="relative flex items-center justify-between gap-4">
        <div className="min-w-0">
          <div className="text-green-100/90 text-sm">Welcome back,</div>
          <div className="font-display font-bold text-3xl sm:text-4xl mt-1 flex items-center gap-2">
            <span className="truncate">{user?.name}</span>
            <Hand className="w-7 h-7 text-amber-200" />
          </div>
          <div className="text-green-50/80 mt-2 text-sm">
            Flat {user?.flat}, {user?.tower} · {user?.property}
          </div>
        </div>
        <img
          src="https://images.unsplash.com/photo-1551361415-69c87624334f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NjY2NjV8MHwxfHNlYXJjaHwzfHxhcGFydG1lbnQlMjBidWlsZGluZyUyMG1vZGVybnxlbnwwfHx8fDE3ODE3ODk3NTJ8MA&ixlib=rb-4.1.0&q=80&w=600"
          alt=""
          className="hidden sm:block w-44 h-32 sm:w-56 sm:h-36 object-cover rounded-xl ring-1 ring-white/20"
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
    <div className="px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
      {/* Mobile welcome banner */}
      <div className="lg:hidden mb-6">
        <WelcomeBanner user={user} />
      </div>

      {/* Stats */}
      <div data-testid="stats-grid" className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-5">
        {stats.map((s, i) => (
          <StatCard key={s.id} stat={s} index={i} />
        ))}
      </div>

      {/* Quick Actions */}
      <section className="mt-8 lg:mt-10">
        <div className="mb-5">
          <h2 className="font-display font-bold text-xl sm:text-2xl text-slate-900">Quick Actions</h2>
          <p className="text-sm text-slate-500 mt-1">
            Manage your requests, track activities and stay connected with your community.
          </p>
        </div>
        <div
          data-testid="quick-actions-grid"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5"
        >
          {actions.map((a, i) => (
            <QuickActionCard key={a.id} action={a} index={i} />
          ))}
        </div>
      </section>

      {/* Footer illustration */}
      <CitySkyline />

      <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
        <div>© 2026 SafeGate Technologies · All rights reserved.</div>
        <div className="flex items-center gap-4">
          <a className="hover:text-slate-600" href="#">Privacy Policy</a>
          <a className="hover:text-slate-600" href="#">Terms of Service</a>
          <a className="hover:text-slate-600" href="#">Support</a>
          <a className="hover:text-slate-600" href="#">Contact Us</a>
        </div>
      </div>
    </div>
  );
}
