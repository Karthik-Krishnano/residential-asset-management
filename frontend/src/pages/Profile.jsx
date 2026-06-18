import { useEffect, useState } from "react";
import { Phone, Mail, MapPin, Calendar, Loader2, Users } from "lucide-react";
import api from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import PageHeader from "@/components/PageHeader";

export default function Profile() {
  const { user: ctxUser } = useAuth();
  const [user, setUser] = useState(ctxUser);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    api.get("/profile").then((r) => setUser(r.data)).finally(() => setLoading(false));
  }, []);

  if (loading && !user) {
    return <div className="flex items-center justify-center py-20 text-slate-400"><Loader2 className="w-5 h-5 animate-spin mr-2" /> Loading…</div>;
  }

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
      <PageHeader title="My Profile" subtitle="Your residence and household details" />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Profile card */}
        <div data-testid="profile-card" className="lg:col-span-1 bg-white rounded-2xl border border-slate-200 overflow-hidden fade-up">
          <div className="h-24 bg-gradient-to-r from-emerald-600 via-green-600 to-emerald-700 relative">
            <div className="absolute inset-0 grain opacity-30" />
          </div>
          <div className="px-5 pb-5 -mt-12">
            <img
              src={user?.avatar}
              alt={user?.name}
              className="w-24 h-24 rounded-2xl ring-4 ring-white object-cover shadow"
            />
            <h2 className="font-display font-bold text-2xl text-slate-900 mt-3">{user?.name}</h2>
            <p className="text-sm text-slate-500">Resident · Flat {user?.flat}, {user?.tower}</p>

            <div className="mt-5 space-y-2.5 text-sm">
              <div className="flex items-center gap-2.5 text-slate-700"><Mail className="w-4 h-4 text-slate-400" /> {user?.email}</div>
              <div className="flex items-center gap-2.5 text-slate-700"><Phone className="w-4 h-4 text-slate-400" /> {user?.phone}</div>
              <div className="flex items-center gap-2.5 text-slate-700"><MapPin className="w-4 h-4 text-slate-400" /> {user?.property}</div>
              <div className="flex items-center gap-2.5 text-slate-700"><Calendar className="w-4 h-4 text-slate-400" /> Member since {user?.member_since}</div>
            </div>
          </div>
        </div>

        {/* Right column */}
        <div className="lg:col-span-2 space-y-5">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 fade-up">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-violet-100 text-violet-700 flex items-center justify-center"><Users className="w-5 h-5" /></div>
              <h3 className="font-display font-bold text-lg text-slate-900">Household members</h3>
            </div>
            <div data-testid="household-list" className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {(user?.household || []).map((m, i) => (
                <div key={m.name} data-testid={`household-${i}`} className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 bg-slate-50/40">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-100 to-green-200 flex items-center justify-center font-display font-bold text-green-800">
                    {m.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}
                  </div>
                  <div className="min-w-0">
                    <div className="font-semibold text-slate-900 truncate">{m.name}</div>
                    <div className="text-xs text-slate-500">{m.relation} · {m.phone}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 fade-up grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
            {[
              { l: "Vehicles", v: 3 },
              { l: "Active passes", v: 3 },
              { l: "Visitors (30d)", v: 18 },
              { l: "Deliveries (30d)", v: 9 },
            ].map((s) => (
              <div key={s.l}>
                <div className="font-display font-bold text-2xl text-slate-900">{s.v}</div>
                <div className="text-xs text-slate-500 mt-1">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
