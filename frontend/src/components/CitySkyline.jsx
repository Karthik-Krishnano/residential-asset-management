const SKYLINE = "https://customer-assets.emergentagent.com/job_fullstack-frontend-1/artifacts/fab0htqc_bottom-bar-desktop.png";

export default function CitySkyline({ className = "" }) {
  return (
    <div
      data-testid="city-skyline"
      className={`relative w-full overflow-hidden pointer-events-none select-none ${className}`}
    >
      <img
        src={SKYLINE}
        alt=""
        className="w-full h-full object-cover object-right-bottom"
        draggable="false"
      />
    </div>
  );
}
