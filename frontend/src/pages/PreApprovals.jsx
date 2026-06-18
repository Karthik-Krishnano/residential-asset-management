import { useEffect, useState } from "react";
import { QrCode, Copy, Loader2, ClipboardCheck, Calendar } from "lucide-react";
import api from "@/lib/api";
import PageHeader from "@/components/PageHeader";
import { toast } from "sonner";

function QrSvg({ value }) {
  // Decorative QR-like grid (not a real QR)
  const cells = [];
  const size = 11;
  // deterministic seed from value
  let h = 0;
  for (let i = 0; i < value.length; i++) h = (h * 31 + value.charCodeAt(i)) % 1000003;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      h = (h * 9301 + 49297) % 233280;
      const isFinder =
        (x < 3 && y < 3) || (x > size - 4 && y < 3) || (x < 3 && y > size - 4);
      const on = isFinder ? true : h % 2 === 0;
      if (on) {
        cells.push(<rect key={`${x}-${y}`} x={x * 10} y={y * 10} width="9" height="9" rx="1" fill="#0F172A" />);
      }
    }
  }
  return (
    <svg viewBox={`0 0 ${size * 10} ${size * 10}`} className="w-full h-full">
      <rect width="100%" height="100%" fill="#fff" />
      {cells}
    </svg>
  );
}

export default function PreApprovals() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/pre-approvals").then((r) => setItems(r.data)).finally(() => setLoading(false));
  }, []);

  const onCopy = (code) => {
    navigator.clipboard?.writeText(code);
    toast.success(`Copied ${code}`);
  };

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
      <PageHeader
        title="Pre-Approvals"
        subtitle="QR passes for your invited guests, deliveries and vendors"
        action={
          <button
            data-testid="new-pass-btn"
            onClick={() => toast.success("Pre-approval flow coming soon")}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-green-600 hover:bg-green-700 text-white text-sm font-semibold"
          >
            <ClipboardCheck className="w-4 h-4" /> New pre-approval
          </button>
        }
      />
      {loading ? (
        <div className="flex items-center justify-center py-20 text-slate-400"><Loader2 className="w-5 h-5 animate-spin mr-2" /> Loading…</div>
      ) : (
        <div data-testid="pre-approvals-grid" className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-5">
          {items.map((p, i) => (
            <div
              key={p.id}
              data-testid={`pre-approval-${p.id}`}
              style={{ animationDelay: `${i * 70}ms` }}
              className="lift fade-up bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm"
            >
              <div className="p-5 flex items-start gap-4">
                <div className="w-24 h-24 rounded-xl bg-slate-50 p-2 ring-1 ring-slate-200 shrink-0">
                  <QrSvg value={p.pass_code} />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-green-700">{p.type}</div>
                  <div className="font-display font-bold text-lg text-slate-900 truncate mt-0.5">{p.name}</div>
                  <button
                    onClick={() => onCopy(p.pass_code)}
                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-mono font-semibold bg-slate-100 hover:bg-slate-200 px-2 py-1 rounded-md text-slate-700"
                  >
                    {p.pass_code} <Copy className="w-3 h-3" />
                  </button>
                </div>
              </div>
              <div className="px-5 py-3 bg-gradient-to-r from-green-50 to-emerald-50 border-t border-slate-100 flex items-center gap-2 text-xs text-slate-600">
                <Calendar className="w-3.5 h-3.5 text-green-700" />
                <span>{p.valid_from} → {p.valid_to}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
