import { useEffect, useState } from "react";
import { BellRing, Loader2, AlertTriangle, Megaphone, Wrench, Sparkles, Shield } from "lucide-react";
import api from "@/lib/api";
import PageHeader from "@/components/PageHeader";

const CATEGORY = {
  Maintenance: { icon: Wrench, tint: "bg-orange-100 text-orange-700" },
  Amenities: { icon: Sparkles, tint: "bg-violet-100 text-violet-700" },
  Community: { icon: Megaphone, tint: "bg-blue-100 text-blue-700" },
  Security: { icon: Shield, tint: "bg-red-100 text-red-700" },
};

const PRIORITY = {
  high: "border-l-red-500",
  medium: "border-l-amber-500",
  low: "border-l-slate-300",
};

export default function Notices() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/notices").then((r) => setItems(r.data)).finally(() => setLoading(false));
  }, []);

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
      <PageHeader
        title="Notices & Alerts"
        subtitle="Community announcements and important updates"
        action={
          <div className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold">
            <BellRing className="w-3.5 h-3.5" /> {items.filter((n) => n.unread).length} unread
          </div>
        }
      />

      {loading ? (
        <div className="flex items-center justify-center py-20 text-slate-400"><Loader2 className="w-5 h-5 animate-spin mr-2" /> Loading notices…</div>
      ) : (
        <div className="space-y-3">
          {items.map((n, i) => {
            const cat = CATEGORY[n.category] || CATEGORY.Community;
            const Icon = cat.icon;
            return (
              <div
                key={n.id}
                data-testid={`notice-${n.id}`}
                style={{ animationDelay: `${i * 60}ms` }}
                className={`lift fade-up bg-white rounded-2xl border border-slate-200 border-l-4 ${PRIORITY[n.priority]} p-5 flex items-start gap-4`}
              >
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${cat.tint} shrink-0`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-display font-semibold text-slate-900">{n.title}</span>
                    {n.unread && <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-green-700 bg-green-100 px-1.5 py-0.5 rounded">New</span>}
                  </div>
                  <p className="text-sm text-slate-600 mt-1">{n.body}</p>
                  <div className="mt-2 flex items-center gap-3 text-[11px] text-slate-400">
                    <span>{n.category}</span>
                    <span>·</span>
                    <span>{n.time}</span>
                    {n.priority === "high" && (
                      <span className="inline-flex items-center gap-1 text-red-600 font-semibold">
                        <AlertTriangle className="w-3 h-3" /> Important
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
