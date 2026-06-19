const LOGO = "https://customer-assets.emergentagent.com/job_fullstack-frontend-1/artifacts/hn9dw6dy_Light%20No%20Background.png";

// Compact brand mark: flame symbol only
export function BrandMark({ size = 40, className = "" }) {
  return (
    <img
      src={LOGO}
      alt="Parimitra"
      draggable="false"
      style={{ width: size, height: size }}
      className={`object-contain shrink-0 ${className}`}
    />
  );
}

// Full brand: symbol + wordmark next to it (theme-aware text color)
export default function Brand({ size = 40, showTagline = true, className = "" }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <BrandMark size={size} />
      <div className="min-w-0">
        <div className="font-display font-bold tracking-tight text-slate-900 dark:text-white text-lg leading-none">
          Parimitra
        </div>
        {showTagline && (
          <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-1 truncate">
            Vehicle Access Intelligence
          </div>
        )}
      </div>
    </div>
  );
}
