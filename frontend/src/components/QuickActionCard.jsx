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

const THEMES = {
  green: {
    card: "from-green-50 to-emerald-50/60 border-green-100/80",
    iconBg: "bg-green-100 text-green-700",
    arrow: "bg-green-600 hover:bg-green-700",
  },
  blue: {
    card: "from-blue-50 to-sky-50/60 border-blue-100/80",
    iconBg: "bg-blue-100 text-blue-700",
    arrow: "bg-blue-600 hover:bg-blue-700",
  },
  orange: {
    card: "from-orange-50 to-amber-50/60 border-orange-100/80",
    iconBg: "bg-orange-100 text-orange-700",
    arrow: "bg-orange-500 hover:bg-orange-600",
  },
  purple: {
    card: "from-violet-50 to-purple-50/60 border-violet-100/80",
    iconBg: "bg-violet-100 text-violet-700",
    arrow: "bg-violet-600 hover:bg-violet-700",
  },
};

export default function QuickActionCard({ action, index = 0 }) {
  const Icon = ICONS[action.icon] || Car;
  const theme = THEMES[action.tint] || THEMES.green;
  const navigate = useNavigate();

  return (
    <button
      data-testid={`quick-action-${action.id}`}
      onClick={() => navigate(action.route)}
      style={{ animationDelay: `${index * 80}ms` }}
      className={`lift fade-up text-left bg-gradient-to-br ${theme.card} border rounded-2xl p-5 sm:p-6 relative overflow-hidden group min-h-[180px] flex flex-col`}
    >
      <div className={`w-11 h-11 rounded-xl ${theme.iconBg} flex items-center justify-center`}>
        <Icon className="w-5 h-5" />
      </div>

      <div className="mt-4 flex-1">
        <div className="font-display font-bold text-slate-900 text-lg leading-tight">
          {action.title}
        </div>
        <div className="text-sm text-slate-600 mt-1.5 max-w-[260px] leading-relaxed">
          {action.desc}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <div
          className={`w-9 h-9 rounded-full ${theme.arrow} text-white flex items-center justify-center transition-all group-hover:translate-x-1`}
        >
          <ArrowRight className="w-4 h-4" />
        </div>
        <span className="text-[11px] uppercase tracking-wider text-slate-400 font-medium">Open</span>
      </div>

      {/* decorative dot pattern */}
      <div className="absolute -right-6 -bottom-6 w-32 h-32 rounded-full bg-white/30 blur-2xl pointer-events-none" />
    </button>
  );
}
