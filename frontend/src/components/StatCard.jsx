import { Car, Users, Truck, ClipboardList, ArrowUpRight, ArrowDownRight } from "lucide-react";

const STAT_IMAGES = {
  total_entries: "https://customer-assets.emergentagent.com/job_fullstack-frontend-1/artifacts/y077ooz7_total-entries.png",
  visitors: "https://customer-assets.emergentagent.com/job_fullstack-frontend-1/artifacts/zfdqpwhj_visitors-this-month.png",
  vendors: "https://customer-assets.emergentagent.com/job_fullstack-frontend-1/artifacts/y75twidy_vendors-this-month.png",
  deliveries: "https://customer-assets.emergentagent.com/job_fullstack-frontend-1/artifacts/3zej1nud_deliveries-this-month.png",
};

const TINTS = {
  blue: "bg-blue-50 text-blue-700",
  green: "bg-green-50 text-green-700",
  orange: "bg-orange-50 text-orange-700",
  purple: "bg-violet-50 text-violet-700",
};

const ICONS = {
  total_entries: Car,
  visitors: Users,
  vendors: Truck,
  deliveries: ClipboardList,
};

const SHORT_LABEL = {
  total_entries: "Total Entries",
  visitors: "Visitors",
  vendors: "Vendors",
  deliveries: "Deliveries",
};

export default function StatCard({ stat, index = 0 }) {
  const up = stat.trend === "up";
  const img = STAT_IMAGES[stat.id];
  const Icon = ICONS[stat.id] || Car;
  const tint = TINTS[stat.tint] || TINTS.green;

  return (
    <div
      data-testid={`stat-card-${stat.id}`}
      style={{ animationDelay: `${index * 60}ms` }}
      className="lift fade-up bg-white rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden"
    >
      {/* MOBILE layout: stacked, illustration in corner */}
      <div className="lg:hidden p-4 relative overflow-hidden min-h-[140px]">
        <div className={`w-9 h-9 rounded-xl ${tint} flex items-center justify-center mb-2 relative z-10`}>
          <Icon className="w-4 h-4" />
        </div>
        <div className="text-[12px] text-slate-500 font-medium leading-tight relative z-10">
          {SHORT_LABEL[stat.id] || stat.label}
        </div>
        <div className="font-display font-bold text-2xl text-slate-900 mt-0.5 relative z-10">
          {stat.value.toLocaleString()}
        </div>
        <div className={`mt-1 inline-flex items-center gap-0.5 text-[11px] font-semibold relative z-10 ${up ? "text-green-700" : "text-red-600"}`}>
          {up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
          {Math.abs(stat.change)}%
        </div>
        <div className="text-[10px] text-slate-400 mt-0.5 relative z-10">vs last month</div>

        {/* Decorative illustration in bottom-right */}
        {img && (
          <img
            src={img}
            alt=""
            draggable="false"
            className="absolute -right-2 -bottom-2 h-[85px] w-auto object-contain opacity-90 pointer-events-none select-none"
          />
        )}
      </div>

      {/* DESKTOP layout: side-by-side with illustration */}
      <div className="hidden lg:flex items-center min-h-[110px]">
        <div className="flex-1 min-w-0 pl-5 py-3">
          <div className="text-[13px] text-slate-500 font-medium leading-tight">{stat.label}</div>
          <div className="font-display font-bold text-3xl xl:text-4xl text-slate-900 mt-0.5">{stat.value.toLocaleString()}</div>
          <div className={`mt-1 inline-flex items-center gap-0.5 text-[11px] font-semibold ${up ? "text-green-700" : "text-red-600"}`}>
            {up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
            {Math.abs(stat.change)}%
            <span className="text-slate-400 font-normal ml-1">vs last month</span>
          </div>
        </div>
        {img && (
          <img
            src={img}
            alt=""
            draggable="false"
            className="h-[100px] xl:h-[120px] w-auto object-contain object-right pr-2 select-none shrink-0"
          />
        )}
      </div>
    </div>
  );
}
