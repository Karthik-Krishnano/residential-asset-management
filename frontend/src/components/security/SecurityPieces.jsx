import {
  LogIn,
  LogOut,
  Users,
  Truck,
  Car,
  AlertTriangle,
  Package,
  UserPlus,
  ShieldAlert,
  BarChart3,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";

const ICONS = {
  "log-in": LogIn,
  "log-out": LogOut,
  "users": Users,
  "truck": Truck,
  "car": Car,
  "user-plus": UserPlus,
  "shield-alert": ShieldAlert,
  "bar-chart-3": BarChart3,
  "package": Package,
  "alert-triangle": AlertTriangle,
};

export const TINT = {
  blue: { bg: "bg-blue-500", soft: "bg-blue-100", text: "text-blue-700", ring: "ring-blue-200" },
  green: { bg: "bg-green-500", soft: "bg-green-100", text: "text-green-700", ring: "ring-green-200" },
  orange: { bg: "bg-orange-500", soft: "bg-orange-100", text: "text-orange-700", ring: "ring-orange-200" },
  purple: { bg: "bg-violet-500", soft: "bg-violet-100", text: "text-violet-700", ring: "ring-violet-200" },
  red: { bg: "bg-red-500", soft: "bg-red-100", text: "text-red-700", ring: "ring-red-200" },
};

export function SecStatCard({ stat, index = 0 }) {
  const Icon = ICONS[stat.icon] || Car;
  const tint = TINT[stat.tint] || TINT.blue;
  const up = stat.trend === "up";

  return (
    <div
      data-testid={`sec-stat-${stat.id}`}
      style={{ animationDelay: `${index * 60}ms` }}
      className="lift fade-up bg-white rounded-2xl border border-slate-200 p-4 lg:p-5 shadow-sm"
    >
      <div className="flex items-center gap-3 lg:gap-4">
        <div className={`relative w-12 h-12 lg:w-14 lg:h-14 rounded-full ${tint.bg} flex items-center justify-center shrink-0`}>
          <span className={`absolute inset-0 rounded-full ${tint.bg} opacity-25 scale-125`} />
          <Icon className="w-5 h-5 lg:w-6 lg:h-6 text-white relative" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="text-[12px] lg:text-[13px] text-slate-500 font-medium leading-tight">{stat.label}</div>
          <div className="font-display font-bold text-2xl lg:text-3xl text-slate-900 mt-0.5">{stat.value.toLocaleString()}</div>
        </div>
      </div>
      <div className={`mt-3 text-[11px] font-medium ${up ? "text-green-700" : "text-red-600"} inline-flex items-center gap-1`}>
        {up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
        {Math.abs(stat.change)}% <span className="text-slate-400 font-normal">vs yesterday</span>
      </div>
    </div>
  );
}

const TYPE_BADGE = {
  Resident: { bg: "bg-green-50 text-green-700 border-green-200", icon: Car, iconBg: "bg-green-500" },
  Visitor: { bg: "bg-orange-50 text-orange-700 border-orange-200", icon: Users, iconBg: "bg-orange-500" },
  Delivery: { bg: "bg-violet-50 text-violet-700 border-violet-200", icon: Truck, iconBg: "bg-violet-500" },
  Vendor: { bg: "bg-violet-50 text-violet-700 border-violet-200", icon: Truck, iconBg: "bg-violet-500" },
  Alert: { bg: "bg-red-50 text-red-700 border-red-200", icon: AlertTriangle, iconBg: "bg-red-500" },
};

export function EventRow({ ev }) {
  const t = TYPE_BADGE[ev.type] || TYPE_BADGE.Resident;
  const Icon = t.icon;
  const isAlert = ev.type === "Alert";
  return (
    <div data-testid={`sec-event-${ev.id}`} className="flex items-center gap-3 px-4 py-2.5 lg:py-3 border-t border-slate-100 first:border-t-0">
      <div className={`w-9 h-9 lg:w-10 lg:h-10 rounded-full ${t.iconBg} flex items-center justify-center shrink-0`}>
        <Icon className="w-4 h-4 lg:w-5 lg:h-5 text-white" />
      </div>
      <div className="min-w-0 flex-1">
        <div className={`font-mono font-bold text-[13px] lg:text-sm ${isAlert ? "text-red-700" : "text-slate-900"} tracking-wide`}>
          {ev.plate}
        </div>
        <div className={`text-[11px] lg:text-[12px] truncate ${isAlert ? "text-red-600 font-medium" : "text-slate-500"}`}>
          {ev.person} <span className="text-slate-300">·</span> {ev.direction}
        </div>
      </div>
      <span className={`hidden sm:inline-flex text-[10px] lg:text-[11px] font-bold uppercase tracking-wider border rounded px-2 py-1 ${t.bg}`}>
        {ev.type}
      </span>
      <span className="text-[11px] lg:text-[12px] text-slate-400 tabular-nums shrink-0">{ev.time}</span>
    </div>
  );
}

export function Donut({ data, total }) {
  const size = 180;
  const stroke = 28;
  const radius = (size - stroke) / 2;
  const c = 2 * Math.PI * radius;
  let acc = 0;

  return (
    <svg viewBox={`0 0 ${size} ${size}`} className="w-[160px] h-[160px] lg:w-[180px] lg:h-[180px] -rotate-90">
      <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="#f1f5f9" strokeWidth={stroke} />
      {data.map((d) => {
        const len = (d.percent / 100) * c;
        const el = (
          <circle
            key={d.label}
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={d.color}
            strokeWidth={stroke}
            strokeDasharray={`${len} ${c - len}`}
            strokeDashoffset={-acc}
            strokeLinecap="butt"
          />
        );
        acc += len;
        return el;
      })}
    </svg>
  );
}

export function ActionTile({ a, onClick }) {
  const Icon = ICONS[a.icon] || Car;
  const tint = TINT[a.tint] || TINT.blue;
  return (
    <button
      data-testid={`sec-action-${a.id}`}
      onClick={onClick}
      className="lift fade-up bg-white rounded-2xl border border-slate-200 p-4 flex flex-col items-center justify-center gap-2 hover:border-green-200 transition-colors min-h-[100px]"
    >
      <div className={`relative w-11 h-11 rounded-full ${tint.bg} flex items-center justify-center`}>
        <span className={`absolute inset-0 rounded-full ${tint.bg} opacity-20 scale-125`} />
        <Icon className="w-5 h-5 text-white relative" />
      </div>
      <div className="font-semibold text-[12px] lg:text-[13px] text-slate-800 text-center leading-tight">{a.title}</div>
    </button>
  );
}
