import { useEffect, useState } from "react";
import { ArrowDownLeft, ArrowUpRight, Loader2 } from "lucide-react";
import api from "@/lib/api";
import PageHeader from "@/components/PageHeader";

const TYPE_TINT = {
  Resident: "bg-green-50 text-green-700 border-green-200",
  Visitor: "bg-blue-50 text-blue-700 border-blue-200",
  Delivery: "bg-orange-50 text-orange-700 border-orange-200",
  Staff: "bg-violet-50 text-violet-700 border-violet-200",
};

export default function AccessLogs() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/access-logs").then((r) => setItems(r.data)).finally(() => setLoading(false));
  }, []);

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
      <PageHeader title="Access Logs" subtitle="Every gate entry and exit captured in real-time" />

      {loading ? (
        <div className="flex items-center justify-center py-20 text-slate-400"><Loader2 className="w-5 h-5 animate-spin mr-2" /> Loading logs…</div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
          {/* Desktop table */}
          <table className="hidden sm:table w-full text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500 tracking-wider">
              <tr>
                <th className="text-left px-5 py-3">Name</th>
                <th className="text-left px-5 py-3">Type</th>
                <th className="text-left px-5 py-3">Vehicle</th>
                <th className="text-left px-5 py-3">Direction</th>
                <th className="text-left px-5 py-3">Gate</th>
                <th className="text-left px-5 py-3">Time</th>
              </tr>
            </thead>
            <tbody>
              {items.map((l, i) => (
                <tr key={l.id} data-testid={`log-row-${l.id}`} className="border-t border-slate-100 hover:bg-slate-50/60">
                  <td className="px-5 py-3 font-medium text-slate-900">{l.name}</td>
                  <td className="px-5 py-3">
                    <span className={`inline-flex items-center text-[11px] font-semibold border rounded-full px-2 py-0.5 ${TYPE_TINT[l.type]}`}>{l.type}</span>
                  </td>
                  <td className="px-5 py-3 font-mono text-slate-700">{l.vehicle}</td>
                  <td className="px-5 py-3">
                    {l.direction === "in" ? (
                      <span className="inline-flex items-center gap-1 text-green-700 text-xs font-semibold"><ArrowDownLeft className="w-3 h-3" /> Entry</span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-slate-500 text-xs font-semibold"><ArrowUpRight className="w-3 h-3" /> Exit</span>
                    )}
                  </td>
                  <td className="px-5 py-3 text-slate-600">{l.gate}</td>
                  <td className="px-5 py-3 text-slate-500">{l.time}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Mobile list */}
          <div className="sm:hidden">
            {items.map((l, i) => (
              <div key={l.id} className="flex items-center gap-3 p-4 border-t border-slate-100 first:border-t-0">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${l.direction === "in" ? "bg-green-50 text-green-700" : "bg-slate-100 text-slate-500"}`}>
                  {l.direction === "in" ? <ArrowDownLeft className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold text-slate-900 truncate">{l.name}</div>
                  <div className="text-[11px] text-slate-500 mt-0.5">{l.vehicle !== "—" ? `${l.vehicle} · ` : ""}{l.gate}</div>
                </div>
                <div className="text-right">
                  <span className={`inline-flex items-center text-[10px] font-semibold border rounded-full px-2 py-0.5 ${TYPE_TINT[l.type]}`}>{l.type}</span>
                  <div className="text-[11px] text-slate-400 mt-1">{l.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
