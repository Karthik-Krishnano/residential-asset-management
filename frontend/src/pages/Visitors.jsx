import { useEffect, useState } from "react";
import { Loader2, Phone, Clock, CheckCircle2, XCircle, AlertCircle, UserPlus } from "lucide-react";
import api from "@/lib/api";
import PageHeader from "@/components/PageHeader";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { toast } from "sonner";

const STATUS_STYLES = {
  approved: { bg: "bg-green-50 text-green-700 border-green-200", icon: CheckCircle2 },
  pending: { bg: "bg-amber-50 text-amber-700 border-amber-200", icon: AlertCircle },
  denied: { bg: "bg-red-50 text-red-600 border-red-200", icon: XCircle },
};

function VisitorRow({ v, idx }) {
  const s = STATUS_STYLES[v.status] || STATUS_STYLES.pending;
  const Icon = s.icon;
  return (
    <div
      data-testid={`visitor-row-${v.id}`}
      style={{ animationDelay: `${idx * 50}ms` }}
      className="fade-up flex items-center gap-4 p-4 rounded-2xl bg-white border border-slate-200 hover:border-green-200 transition-colors"
    >
      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-100 to-emerald-200 flex items-center justify-center font-display font-bold text-green-800">
        {v.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}
      </div>
      <div className="flex-1 min-w-0">
        <div className="font-semibold text-slate-900 truncate">{v.name}</div>
        <div className="text-xs text-slate-500 mt-0.5">{v.purpose}</div>
        <div className="flex items-center gap-3 mt-1.5 text-[11px] text-slate-400">
          <span className="inline-flex items-center gap-1"><Clock className="w-3 h-3" /> {v.time}</span>
          <span className="inline-flex items-center gap-1"><Phone className="w-3 h-3" /> {v.phone}</span>
        </div>
      </div>
      <span className={`hidden sm:inline-flex items-center gap-1 text-xs font-semibold border rounded-full px-2.5 py-1 ${s.bg}`}>
        <Icon className="w-3 h-3" /> {v.status.charAt(0).toUpperCase() + v.status.slice(1)}
      </span>
    </div>
  );
}

export default function Visitors() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/visitors").then((r) => setItems(r.data)).finally(() => setLoading(false));
  }, []);

  const upcoming = items.filter((v) => v.tab === "upcoming");
  const past = items.filter((v) => v.tab === "past");

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
      <PageHeader
        title="My Visitors"
        subtitle="Track upcoming guests and review past visits"
        action={
          <button
            data-testid="invite-visitor-btn"
            onClick={() => toast.success("Open Pre-Approvals to invite a visitor")}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-green-600 hover:bg-green-700 text-white text-sm font-semibold"
          >
            <UserPlus className="w-4 h-4" /> Invite visitor
          </button>
        }
      />

      {loading ? (
        <div className="flex items-center justify-center py-20 text-slate-400"><Loader2 className="w-5 h-5 animate-spin mr-2" /> Loading visitors…</div>
      ) : (
        <Tabs defaultValue="upcoming" className="w-full">
          <TabsList data-testid="visitors-tabs" className="bg-slate-100 mb-5">
            <TabsTrigger data-testid="tab-upcoming" value="upcoming">Upcoming ({upcoming.length})</TabsTrigger>
            <TabsTrigger data-testid="tab-past" value="past">Past ({past.length})</TabsTrigger>
          </TabsList>
          <TabsContent value="upcoming" className="space-y-3">
            {upcoming.map((v, i) => <VisitorRow key={v.id} v={v} idx={i} />)}
            {upcoming.length === 0 && <div className="text-sm text-slate-500 py-10 text-center">No upcoming visitors</div>}
          </TabsContent>
          <TabsContent value="past" className="space-y-3">
            {past.map((v, i) => <VisitorRow key={v.id} v={v} idx={i} />)}
            {past.length === 0 && <div className="text-sm text-slate-500 py-10 text-center">No past visitors</div>}
          </TabsContent>
        </Tabs>
      )}
    </div>
  );
}
