import { useEffect, useState } from "react";
import { Loader2, Clock, IndianRupee, Waves, Dumbbell, CircleDot, Users, Baby, Flower, Sparkles } from "lucide-react";
import api from "@/lib/api";
import PageHeader from "@/components/PageHeader";
import { toast } from "sonner";

const ICONS = { waves: Waves, dumbbell: Dumbbell, "circle-dot": CircleDot, users: Users, baby: Baby, flower: Flower };
const STATUS = {
  open: { label: "Open now", color: "bg-green-100 text-green-700" },
  by_booking: { label: "By booking", color: "bg-amber-100 text-amber-700" },
  closed: { label: "Closed", color: "bg-slate-200 text-slate-600" },
};

export default function Amenities() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/amenities").then((r) => setItems(r.data)).finally(() => setLoading(false));
  }, []);

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
      <PageHeader title="Amenities" subtitle="Book and explore facilities at Green Meadows" />

      {loading ? (
        <div className="flex items-center justify-center py-20 text-slate-400"><Loader2 className="w-5 h-5 animate-spin mr-2" /> Loading amenities…</div>
      ) : (
        <div data-testid="amenities-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((a, i) => {
            const Icon = ICONS[a.icon] || Sparkles;
            const s = STATUS[a.status];
            return (
              <div
                key={a.id}
                data-testid={`amenity-${a.id}`}
                style={{ animationDelay: `${i * 70}ms` }}
                className="lift fade-up bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm flex flex-col"
              >
                <div className="relative h-40 overflow-hidden">
                  <img src={a.image} alt={a.name} className="w-full h-full object-cover" />
                  <span className={`absolute top-3 right-3 text-[11px] font-semibold rounded-full px-2.5 py-1 ${s.color}`}>{s.label}</span>
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-green-50 text-green-700 flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-display font-semibold text-lg text-slate-900">{a.name}</h3>
                  </div>
                  <div className="mt-4 space-y-1.5 text-sm text-slate-600">
                    <div className="inline-flex items-center gap-2"><Clock className="w-3.5 h-3.5 text-slate-400" /> {a.hours}</div>
                    <div className="inline-flex items-center gap-2"><IndianRupee className="w-3.5 h-3.5 text-slate-400" /> {a.fee}</div>
                  </div>
                  <button
                    onClick={() => toast.success(`${a.name} — booking link sent to your email`)}
                    data-testid={`book-${a.id}`}
                    className="mt-5 w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold transition-colors"
                  >
                    Book / Reserve
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
