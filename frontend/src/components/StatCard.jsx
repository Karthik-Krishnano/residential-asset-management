import {
  Car,
  Users,
  Truck,
  ClipboardList,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";

const TINTS = {
  blue: { bg: "bg-blue-50", text: "text-blue-700", ring: "ring-blue-200" },
  green: { bg: "bg-green-50", text: "text-green-700", ring: "ring-green-200" },
  orange: { bg: "bg-orange-50", text: "text-orange-700", ring: "ring-orange-200" },
  purple: { bg: "bg-violet-50", text: "text-violet-700", ring: "ring-violet-200" },
};

const ICONS = {
  total_entries: Car,
  visitors: Users,
  vendors: Truck,
  deliveries: ClipboardList,
};

export default function StatCard({ stat, index = 0 }) {
  const tint = TINTS[stat.tint] || TINTS.green;
  const Icon = ICONS[stat.id] || Car;
  const up = stat.trend === "up";

  return (
    <div
      data-testid={`stat-card-${stat.id}`}
      style={{ animationDelay: `${index * 60}ms` }}
      className="lift fade-up bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm relative overflow-hidden"
    >
      <div className="flex items-start justify-between">
        <div className={`w-11 h-11 rounded-xl ${tint.bg} ${tint.text} flex items-center justify-center ring-1 ${tint.ring}`}>
          <Icon className="w-5 h-5" />
        </div>
        <span
          className={`inline-flex items-center gap-0.5 text-[11px] font-semibold px-2 py-1 rounded-full ${
            up ? "bg-green-50 text-green-700" : "bg-red-50 text-red-600"
          }`}
        >
          {up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
          {Math.abs(stat.change)}%
        </span>
      </div>
      <div className="mt-5">
        <div className="text-sm text-slate-500">{stat.label}</div>
        <div className="font-display font-bold text-3xl sm:text-4xl text-slate-900 mt-1">
          {stat.value.toLocaleString()}
        </div>
        <div className="text-[11px] text-slate-400 mt-1">vs last month</div>
      </div>
    </div>
  );
}
