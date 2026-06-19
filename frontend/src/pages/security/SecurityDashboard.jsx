import { useEffect, useState } from "react";
import { ChevronRight, FileText } from "lucide-react";
import { toast } from "sonner";
import api from "@/lib/api";
import {
  SecStatCard,
  EventRow,
  Donut,
  ActionTile,
} from "@/components/security/SecurityPieces";

export default function SecurityDashboard() {
  const [stats, setStats] = useState([]);
  const [events, setEvents] = useState([]);
  const [dist, setDist] = useState(null);
  const [actions, setActions] = useState([]);

  useEffect(() => {
    api.get("/security/stats").then((r) => setStats(r.data)).catch(() => {});
    api.get("/security/recent-events").then((r) => setEvents(r.data)).catch(() => {});
    api.get("/security/vehicle-distribution").then((r) => setDist(r.data)).catch(() => {});
    api.get("/security/quick-actions").then((r) => setActions(r.data)).catch(() => {});
  }, []);

  const triggerAction = (a) => toast.success(`${a.title} — flow coming soon`);

  return (
    <div className="lg:h-full lg:overflow-hidden flex flex-col">
      <div className="flex-1 lg:overflow-hidden px-4 sm:px-6 lg:px-7 py-4 lg:py-5 flex flex-col gap-4 lg:gap-4 min-h-0">
        {/* Stats */}
        <div data-testid="sec-stats-grid" className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4 shrink-0">
          {stats.map((s, i) => (
            <SecStatCard key={s.id} stat={s} index={i} />
          ))}
        </div>

        {/* Main grid: Recent Events (left) + Right column */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-4 lg:flex-1 lg:min-h-0">
          {/* Recent Events */}
          <section
            data-testid="sec-recent-events"
            className="bg-white rounded-2xl border border-slate-200 lg:col-span-7 flex flex-col min-h-0 overflow-hidden"
          >
            <div className="flex items-center justify-between px-4 lg:px-5 py-3 border-b border-slate-100 shrink-0">
              <h3 className="font-display font-bold text-lg text-slate-900">Recent Events</h3>
              <button className="text-[12px] font-semibold text-blue-600 hover:text-blue-700">View All</button>
            </div>
            <div className="flex-1 overflow-y-auto">
              {events.map((ev) => <EventRow key={ev.id} ev={ev} />)}
            </div>
            <button
              data-testid="sec-view-full-logs"
              onClick={() => toast.success("Opening full access logs…")}
              className="m-3 lg:m-4 px-4 py-2.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
            >
              <FileText className="w-4 h-4" /> View Full Logs <ChevronRight className="w-4 h-4 ml-auto" />
            </button>
          </section>

          {/* Right column: distribution + quick actions */}
          <div className="lg:col-span-5 flex flex-col gap-4 min-h-0">
            <section
              data-testid="sec-vehicle-distribution"
              className="bg-white rounded-2xl border border-slate-200 p-4 lg:p-5"
            >
              <h3 className="font-display font-bold text-lg text-slate-900 mb-3">Vehicle Category Distribution</h3>
              {dist && (
                <div className="flex items-center gap-4">
                  <div className="relative shrink-0">
                    <Donut data={dist.categories} total={dist.total} />
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <div className="font-display font-bold text-2xl text-slate-900">{dist.total}</div>
                      <div className="text-[11px] text-slate-500 -mt-0.5">Total Vehicles</div>
                    </div>
                  </div>
                  <div className="flex-1 space-y-2.5 min-w-0">
                    {dist.categories.map((c) => (
                      <div key={c.label} className="flex items-center gap-2 text-[12px] lg:text-[13px]">
                        <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: c.color }} />
                        <span className="text-slate-700 flex-1 truncate">{c.label}</span>
                        <span className="font-semibold text-slate-900">{c.percent}%</span>
                        <span className="text-slate-400 tabular-nums">({c.value})</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </section>

            <section
              data-testid="sec-quick-actions"
              className="bg-white rounded-2xl border border-slate-200 p-4 lg:p-5 flex-1 flex flex-col min-h-0"
            >
              <h3 className="font-display font-bold text-lg text-slate-900 mb-3">Quick Actions</h3>
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 flex-1 lg:auto-rows-fr">
                {actions.map((a) => (
                  <ActionTile key={a.id} a={a} onClick={() => triggerAction(a)} />
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
