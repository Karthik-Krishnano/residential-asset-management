import { useEffect, useState } from "react";
import { Truck, Clock, CheckCircle2, Loader2 } from "lucide-react";
import api from "@/lib/api";
import PageHeader from "@/components/PageHeader";

const STATUS = {
  at_gate: { label: "At gate", color: "bg-amber-50 text-amber-700 border-amber-200", dot: "bg-amber-500" },
  out_for_delivery: { label: "Out for delivery", color: "bg-blue-50 text-blue-700 border-blue-200", dot: "bg-blue-500" },
  pending: { label: "Pending", color: "bg-slate-50 text-slate-600 border-slate-200", dot: "bg-slate-400" },
  collected: { label: "Collected", color: "bg-green-50 text-green-700 border-green-200", dot: "bg-green-500" },
};

const COURIER_COLOR = {
  Amazon: "bg-orange-100 text-orange-700",
  Flipkart: "bg-blue-100 text-blue-700",
  Zomato: "bg-red-100 text-red-700",
  BlueDart: "bg-violet-100 text-violet-700",
  FedEx: "bg-purple-100 text-purple-700",
};

export default function Deliveries() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/deliveries").then((r) => setItems(r.data)).finally(() => setLoading(false));
  }, []);

  const live = items.filter((d) => d.status !== "collected");
  const past = items.filter((d) => d.status === "collected");

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
      <PageHeader title="My Deliveries" subtitle="Track parcels, food orders and couriers in real-time" />

      {loading ? (
        <div className="flex items-center justify-center py-20 text-slate-400"><Loader2 className="w-5 h-5 animate-spin mr-2" /> Loading deliveries…</div>
      ) : (
        <>
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-slate-700 mb-3">Active ({live.length})</h3>
            <div data-testid="active-deliveries" className="space-y-3">
              {live.map((d, i) => {
                const s = STATUS[d.status];
                return (
                  <div
                    key={d.id}
                    data-testid={`delivery-${d.id}`}
                    style={{ animationDelay: `${i * 60}ms` }}
                    className="lift fade-up flex flex-col sm:flex-row sm:items-center gap-4 p-4 sm:p-5 bg-white rounded-2xl border border-slate-200"
                  >
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${COURIER_COLOR[d.courier] || "bg-slate-100 text-slate-700"}`}>
                      <Truck className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-slate-900">{d.courier}</span>
                        <span className="text-xs text-slate-400 font-mono">#{d.tracking}</span>
                      </div>
                      <div className="text-sm text-slate-600 mt-0.5">{d.item}</div>
                      <div className="text-xs text-slate-400 mt-1 inline-flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {d.expected}
                      </div>
                    </div>
                    <span className={`inline-flex items-center gap-1.5 self-start sm:self-auto text-xs font-semibold border rounded-full px-2.5 py-1 ${s.color}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${s.dot} pulse-dot`} /> {s.label}
                    </span>
                  </div>
                );
              })}
              {live.length === 0 && <div className="text-sm text-slate-500 py-10 text-center bg-white rounded-2xl border border-slate-200">No active deliveries</div>}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-700 mb-3">Collected ({past.length})</h3>
            <div data-testid="past-deliveries" className="space-y-3 opacity-95">
              {past.map((d, i) => (
                <div key={d.id} className="flex items-center gap-4 p-4 bg-white rounded-2xl border border-slate-200">
                  <div className="w-10 h-10 rounded-xl bg-green-50 text-green-700 flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-slate-900">{d.courier} · <span className="text-slate-600 font-normal">{d.item}</span></div>
                    <div className="text-xs text-slate-400 mt-0.5">{d.expected}</div>
                  </div>
                  <span className="text-xs text-green-700 font-semibold">Collected</span>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
