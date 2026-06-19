import { useNavigate } from "react-router-dom";
import {
  UserCheck,
  Car,
  CalendarClock,
  Package,
  QrCode,
  MapPin,
  ArrowRight,
} from "lucide-react";

const ICONS = {
  "user-check": UserCheck,
  "car": Car,
  "calendar-clock": CalendarClock,
  "package": Package,
  "qr-code": QrCode,
  "map-pin": MapPin,
};

const ACTION_IMAGES = {
  pre_approve_visitor: "https://customer-assets.emergentagent.com/job_fullstack-frontend-1/artifacts/zfdqpwhj_visitors-this-month.png",
  add_vehicle: "https://customer-assets.emergentagent.com/job_fullstack-frontend-1/artifacts/y077ooz7_total-entries.png",
  schedule_vendor: "https://customer-assets.emergentagent.com/job_fullstack-frontend-1/artifacts/y75twidy_vendors-this-month.png",
  expecting_delivery: "https://customer-assets.emergentagent.com/job_fullstack-frontend-1/artifacts/3zej1nud_deliveries-this-month.png",
  generate_qr_pass: null,
  my_deliveries: "https://customer-assets.emergentagent.com/job_fullstack-frontend-1/artifacts/3zej1nud_deliveries-this-month.png",
};

const THEMES = {
  green: {
    card: "from-green-50 to-emerald-50/60 border-green-100",
    iconBg: "bg-green-100 text-green-700",
    arrow: "bg-green-600 hover:bg-green-700",
  },
  blue: {
    card: "from-blue-50 to-sky-50/60 border-blue-100",
    iconBg: "bg-blue-100 text-blue-700",
    arrow: "bg-blue-600 hover:bg-blue-700",
  },
  orange: {
    card: "from-orange-50 to-amber-50/60 border-orange-100",
    iconBg: "bg-orange-100 text-orange-700",
    arrow: "bg-orange-500 hover:bg-orange-600",
  },
  purple: {
    card: "from-violet-50 to-purple-50/60 border-violet-100",
    iconBg: "bg-violet-100 text-violet-700",
    arrow: "bg-violet-600 hover:bg-violet-700",
  },
};

export default function QuickActionCard({ action, index = 0, compact = false }) {
  const Icon = ICONS[action.icon] || Car;
  const theme = THEMES[action.tint] || THEMES.green;
  const navigate = useNavigate();
  const img = ACTION_IMAGES[action.id];

  return (
    <button
      data-testid={`quick-action-${action.id}`}
      onClick={() => navigate(action.route)}
      style={{ animationDelay: `${index * 70}ms` }}
      className={`lift fade-up text-left bg-gradient-to-br ${theme.card} border rounded-2xl relative overflow-hidden group flex items-stretch ${
        compact ? "min-h-[110px]" : "min-h-[170px]"
      }`}
    >
      {/* Left content */}
      <div className="flex-1 min-w-0 p-3 lg:p-3 xl:p-4 flex flex-col justify-between">
        <div className="min-w-0">
          <div className={`w-7 h-7 lg:w-8 lg:h-8 rounded-lg ${theme.iconBg} flex items-center justify-center`}>
            <Icon className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
          </div>
          <div className="mt-2">
            <div className="font-display font-bold text-slate-900 text-[13px] lg:text-[14px] xl:text-[15px] leading-tight">
              {action.title}
            </div>
            <div className="text-[11px] xl:text-[12px] text-slate-600 mt-0.5 leading-snug line-clamp-2">
              {action.desc}
            </div>
          </div>
        </div>

        <div className={`mt-2 w-7 h-7 lg:w-8 lg:h-8 rounded-full ${theme.arrow} text-white flex items-center justify-center transition-transform group-hover:translate-x-1 shrink-0`}>
          <ArrowRight className="w-3 h-3 lg:w-3.5 lg:h-3.5" />
        </div>
      </div>

      {/* Right illustration */}
      <div className="relative w-2/5 max-w-[150px] flex items-center justify-end shrink-0">
        {img ? (
          <img
            src={img}
            alt=""
            draggable="false"
            className="h-full max-h-[120px] w-auto object-contain object-right pr-1 select-none"
          />
        ) : (
          <QrPattern />
        )}
      </div>

      <div className="absolute -right-8 -bottom-8 w-28 h-28 rounded-full bg-white/30 blur-2xl pointer-events-none" />
    </button>
  );
}

function QrPattern() {
  return (
    <div className="w-[88px] h-[88px] lg:w-[100px] lg:h-[100px] mr-3 rounded-2xl bg-white shadow-sm p-2 ring-1 ring-slate-200">
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <rect width="100" height="100" fill="#fff" />
        <g fill="#0F172A">
          <rect x="5" y="5" width="22" height="22" rx="3" />
          <rect x="73" y="5" width="22" height="22" rx="3" />
          <rect x="5" y="73" width="22" height="22" rx="3" />
        </g>
        <g fill="#fff">
          <rect x="11" y="11" width="10" height="10" rx="1" />
          <rect x="79" y="11" width="10" height="10" rx="1" />
          <rect x="11" y="79" width="10" height="10" rx="1" />
        </g>
        <g fill="#0F172A">
          {[
            [40, 10], [50, 10], [60, 10], [35, 20], [55, 20], [65, 20],
            [40, 30], [50, 30], [60, 30], [70, 35], [85, 35],
            [10, 40], [25, 40], [35, 45], [45, 45], [55, 45], [65, 45], [75, 45], [85, 45],
            [15, 55], [25, 55], [45, 55], [65, 55], [85, 55],
            [35, 65], [55, 65], [75, 65], [85, 65],
            [45, 75], [55, 75], [65, 75], [75, 75], [85, 75],
            [40, 85], [50, 85], [60, 85], [70, 85], [80, 85], [90, 85],
          ].map(([x, y], i) => (
            <rect key={i} x={x} y={y} width="6" height="6" rx="1" />
          ))}
        </g>
      </svg>
    </div>
  );
}
