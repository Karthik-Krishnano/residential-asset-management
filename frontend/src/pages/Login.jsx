import { useState } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import { Eye, EyeOff, ArrowRight, Loader2, KeyRound, User } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/context/AuthContext";
import { BrandMark } from "@/components/Brand";
import ThemeToggle from "@/components/ThemeToggle";

export default function Login() {
  const { user, login, loading } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState("rahul");
  const [password, setPassword] = useState("safegate123");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");

  if (user) return <Navigate to={user.role === "security" ? "/security" : "/"} replace />;

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const u = await login(username, password);
      toast.success(`Welcome back to Parimitra, ${u.name}!`);
      navigate(u.role === "security" ? "/security" : "/");
    } catch (err) {
      const msg = err?.response?.data?.detail || "Login failed. Try again.";
      setError(msg);
      toast.error(msg);
    }
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[#F8FAF8] dark:bg-slate-950">
      {/* Floating theme toggle */}
      <div className="fixed top-4 right-4 z-50">
        <ThemeToggle className="bg-white/80 dark:bg-slate-900/80 backdrop-blur shadow-sm ring-1 ring-slate-200 dark:ring-slate-700" />
      </div>

      {/* Left side / Top on mobile - decorative */}
      <div className="relative lg:flex-1 lg:min-h-screen bg-gradient-to-br from-green-700 via-emerald-700 to-green-900 overflow-hidden">
        <div className="absolute inset-0 grain opacity-30" />
        <img
          src="https://images.unsplash.com/photo-1551361415-69c87624334f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NjY2NjV8MHwxfHNlYXJjaHwzfHxhcGFydG1lbnQlMjBidWlsZGluZyUyMG1vZGVybnxlbnwwfHx8fDE3ODE3ODk3NTJ8MA&ixlib=rb-4.1.0&q=80&w=1080"
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-luminosity"
        />
        <div className="relative h-full px-8 lg:px-16 py-12 lg:py-20 text-white flex flex-col">
          <div className="flex items-center gap-3">
            <BrandMark size={56} className="brightness-0 invert" />
            <div>
              <div className="font-display font-bold text-2xl leading-none">Parimitra</div>
              <div className="text-[11px] text-green-100/80 mt-1">Vehicle Access Intelligence</div>
            </div>
          </div>

          <div className="hidden lg:block mt-auto">
            <h1 className="font-display font-bold text-4xl xl:text-5xl leading-tight tracking-tight">
              A safer gate.<br />
              A smarter community.
            </h1>
            <p className="mt-4 text-green-50/80 text-base max-w-md leading-relaxed">
              Pre-approve visitors, manage vendors, track deliveries and own your community access — all from one resident portal.
            </p>
            <div className="mt-8 flex items-center gap-5">
              {[
                { label: "Visitors managed", value: "12M+" },
                { label: "Communities", value: "1,800+" },
                { label: "Avg gate wait", value: "< 12s" },
              ].map((s) => (
                <div key={s.label}>
                  <div className="font-display font-bold text-2xl">{s.value}</div>
                  <div className="text-[11px] text-green-100/70 uppercase tracking-wider mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* mobile compact tagline */}
          <div className="lg:hidden mt-6 mb-2">
            <h1 className="font-display font-bold text-2xl leading-tight">A safer gate. A smarter community.</h1>
            <p className="mt-2 text-green-50/80 text-sm">Sign in to your resident portal.</p>
          </div>
        </div>
      </div>

      {/* Right side - Form */}
      <div className="lg:flex-1 flex items-center justify-center px-6 py-10 lg:py-12">
        <div className="w-full max-w-md fade-up">
          <h2 className="font-display font-bold text-3xl lg:text-4xl text-slate-900">Welcome back</h2>
          <p className="text-slate-500 mt-2">Sign in to continue to your resident portal.</p>

          {/* Demo credentials hint */}
          <div data-testid="demo-credentials" className="mt-6 p-3 rounded-xl border border-green-200 bg-green-50/60 text-sm space-y-2">
            <div className="font-semibold text-green-900 text-xs uppercase tracking-wider">Demo credentials</div>
            <button
              type="button"
              onClick={() => { setUsername("rahul"); setPassword("safegate123"); }}
              data-testid="demo-fill-resident"
              className="w-full text-left rounded-lg bg-white/80 border border-green-200/70 px-3 py-2 hover:border-green-400 transition-colors"
            >
              <div className="text-[10px] font-bold uppercase tracking-wider text-green-700">Resident portal</div>
              <div className="font-mono text-[12px] text-slate-700 mt-0.5">
                rahul <span className="text-slate-300 mx-1">·</span> safegate123
              </div>
            </button>
            <button
              type="button"
              onClick={() => { setUsername("root"); setPassword("secure123"); }}
              data-testid="demo-fill-security"
              className="w-full text-left rounded-lg bg-white/80 border border-blue-200/70 px-3 py-2 hover:border-blue-400 transition-colors"
            >
              <div className="text-[10px] font-bold uppercase tracking-wider text-blue-700">Security portal</div>
              <div className="font-mono text-[12px] text-slate-700 mt-0.5">
                root <span className="text-slate-300 mx-1">·</span> secure123
              </div>
            </button>
          </div>

          <form onSubmit={onSubmit} className="mt-6 space-y-4">
            <div>
              <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Username</label>
              <div className="mt-1.5 relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  data-testid="login-username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 bg-white focus:border-green-500 focus:ring-2 focus:ring-green-100 outline-none transition-all"
                  placeholder="rahul"
                  autoComplete="username"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Password</label>
              <div className="mt-1.5 relative">
                <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  data-testid="login-password"
                  type={show ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-12 py-3 rounded-xl border border-slate-200 bg-white focus:border-green-500 focus:ring-2 focus:ring-green-100 outline-none transition-all"
                  placeholder="••••••••"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  data-testid="login-toggle-password"
                  onClick={() => setShow((s) => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {error && (
              <div data-testid="login-error" className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                {error}
              </div>
            )}

            <button
              type="submit"
              data-testid="login-submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-green-600 hover:bg-green-700 text-white font-semibold transition-colors disabled:opacity-60"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <>Sign in <ArrowRight className="w-4 h-4" /></>}
            </button>
          </form>

          <div className="mt-6 flex items-center justify-between text-sm text-slate-500">
            <button className="hover:text-green-700">Forgot password?</button>
            <button className="hover:text-green-700">Help</button>
          </div>

          <div className="mt-10 text-center text-xs text-slate-400">
            © 2026 Parimitra Technologies · All rights reserved.
          </div>
        </div>
      </div>
    </div>
  );
}
