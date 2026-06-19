import { useEffect, useState } from "react";
import {
  Phone,
  Mail,
  Calendar,
  Clock,
  Droplet,
  Pencil,
  UserRound,
  Eye,
  MapPin,
  Users,
  IdCard,
  Car,
  Info,
  ShieldCheck,
  BadgeCheck,
  Briefcase,
  Loader2,
} from "lucide-react";
import { toast } from "sonner";
import api from "@/lib/api";
import { useAuth } from "@/context/AuthContext";

function VerifiedPill() {
  return (
    <span className="inline-flex items-center gap-1 text-[10px] lg:text-[11px] font-semibold text-green-700 bg-green-50 border border-green-200 rounded-full px-2 py-0.5 dark:bg-green-500/10 dark:text-green-300 dark:border-green-700/40">
      <BadgeCheck className="w-3 h-3" /> Verified
    </span>
  );
}

function HeroLine({ icon: Icon, label, value, verified }) {
  return (
    <div className="flex items-start gap-3 py-3 border-b border-slate-100 dark:border-slate-800 last:border-b-0">
      <div className="w-8 h-8 rounded-lg bg-slate-50 text-slate-500 flex items-center justify-center shrink-0 mt-0.5 dark:bg-slate-800 dark:text-slate-400">
        <Icon className="w-4 h-4" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-[11px] text-slate-500 dark:text-slate-400 leading-tight">{label}</div>
        <div className="flex items-center gap-2 mt-0.5">
          <span className="text-sm text-slate-900 dark:text-slate-100 font-medium truncate">{value}</span>
          {verified && <VerifiedPill />}
        </div>
      </div>
    </div>
  );
}

function SectionCard({ title, icon: Icon, iconTint = "green", action, children, testId }) {
  const tints = {
    green: "bg-green-50 text-green-700 dark:bg-green-500/15 dark:text-green-300",
    blue: "bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300",
    purple: "bg-violet-50 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300",
  };
  return (
    <div data-testid={testId} className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 fade-up">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2.5">
          <div className={`w-8 h-8 rounded-lg ${tints[iconTint]} flex items-center justify-center`}>
            <Icon className="w-4 h-4" />
          </div>
          <h3 className="font-display font-bold text-slate-900 dark:text-slate-100">{title}</h3>
        </div>
        {action}
      </div>
      {children}
    </div>
  );
}

function KV({ label, value, verified, mono }) {
  return (
    <div className="flex items-center justify-between py-2 text-sm">
      <span className="text-slate-500 dark:text-slate-400 text-[13px]">{label}</span>
      <div className="flex items-center gap-2">
        <span className={`text-slate-900 dark:text-slate-100 ${mono ? "font-mono" : "font-medium"}`}>{value}</span>
        {verified && <VerifiedPill />}
      </div>
    </div>
  );
}

export default function SecurityProfile() {
  const { user: ctx } = useAuth();
  const [user, setUser] = useState(ctx);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    api.get("/profile").then((r) => setUser(r.data)).finally(() => setLoading(false));
  }, []);

  if (loading && !user) {
    return (
      <div className="flex items-center justify-center py-20 text-slate-400">
        <Loader2 className="w-5 h-5 animate-spin mr-2" /> Loading…
      </div>
    );
  }
  if (!user) return null;

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6 lg:py-8 max-w-[1280px] mx-auto">
      {/* Title */}
      <div className="flex items-start justify-between gap-4 mb-6">
        <div>
          <h1 className="font-display font-bold text-2xl lg:text-3xl text-slate-900 dark:text-slate-100 tracking-tight">Security Profile</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1 text-sm">View and manage your security details and verification information.</p>
        </div>
        <button
          data-testid="sec-edit-profile-btn"
          onClick={() => toast.success("Edit profile flow coming soon")}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-green-600 text-green-700 dark:text-green-400 text-sm font-semibold hover:bg-green-50 dark:hover:bg-green-500/10 transition-colors"
        >
          <Pencil className="w-3.5 h-3.5" /> Edit Profile
        </button>
      </div>

      {/* Hero */}
      <div data-testid="sec-profile-hero" className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 lg:p-7 fade-up">
        <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr_1fr] gap-6 lg:gap-10">
          {/* Avatar */}
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            <img
              src={user.avatar}
              alt={user.name}
              className="w-32 h-32 lg:w-36 lg:h-36 rounded-full object-cover ring-4 ring-white dark:ring-slate-900 shadow"
            />
            <div className="mt-4">
              <div className="font-display font-bold text-2xl text-slate-900 dark:text-slate-100">{user.name}</div>
              <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-green-700 dark:text-green-300 bg-green-50 dark:bg-green-500/10 border border-green-200 dark:border-green-700/40 rounded-full px-2.5 py-1">
                <ShieldCheck className="w-3 h-3" /> Verified Security
              </span>
            </div>
          </div>

          {/* Col 1 */}
          <div className="space-y-0">
            <HeroLine icon={IdCard} label="Employee ID" value={user.employee_id} />
            <HeroLine icon={Calendar} label="Date of Joining" value={user.date_of_joining} />
            <HeroLine icon={Briefcase} label="Designation" value={user.designation} />
            <HeroLine icon={Clock} label="Shift" value={user.shift_label} />
          </div>

          {/* Col 2 */}
          <div className="space-y-0">
            <HeroLine icon={Phone} label="Phone Number" value={user.phone} verified={user.phone_verified} />
            <HeroLine icon={Mail} label="Email" value={user.email} verified={user.email_verified} />
            <HeroLine icon={UserRound} label="Emergency Contact" value={`${user.emergency_contact?.phone} (${user.emergency_contact?.name})`} />
            <HeroLine icon={Droplet} label="Blood Group" value={user.blood_group} />
          </div>
        </div>
      </div>

      {/* Row 1: Personal + Address + Aadhar */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mt-5">
        <SectionCard title="Personal Details" icon={UserRound} iconTint="blue" testId="sec-personal">
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            <KV label="Date of Birth" value={user.personal?.dob} />
            <KV label="Gender" value={user.personal?.gender} />
            <KV label="Father's Name" value={user.personal?.father_name} />
            <KV label="Marital Status" value={user.personal?.marital_status} />
            <KV label="Nationality" value={user.personal?.nationality} />
            <KV label="Languages Known" value={user.personal?.languages} />
          </div>
        </SectionCard>

        <SectionCard
          title="Address (As per Aadhar Card)"
          icon={Users}
          iconTint="green"
          testId="sec-address"
          action={user.address?.primary && (
            <span className="inline-flex items-center text-[10px] font-semibold bg-green-100 dark:bg-green-500/15 text-green-700 dark:text-green-300 rounded-full px-2 py-0.5">
              Primary Address
            </span>
          )}
        >
          <div className="flex gap-3 p-4 rounded-xl bg-green-50/40 dark:bg-green-500/5 border border-green-100/70 dark:border-green-700/30">
            <div className="w-9 h-9 rounded-lg bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300 flex items-center justify-center shrink-0">
              <MapPin className="w-4 h-4" />
            </div>
            <div className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {(user.address?.lines || []).map((l, i) => (
                <div key={i}>{l}</div>
              ))}
            </div>
          </div>
        </SectionCard>

        <SectionCard title="Aadhar Details" icon={IdCard} iconTint="green" testId="sec-aadhar">
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            <KV label="Aadhar Number" value={user.aadhar?.number} verified={user.aadhar?.verified} mono />
            <KV label="Issue Date" value={user.aadhar?.issue_date} />
            <KV label="Issuing Authority" value={user.aadhar?.issuing_authority} />
            <div className="flex items-center justify-between py-2 text-sm">
              <span className="text-slate-500 dark:text-slate-400 text-[13px]">Document</span>
              <button
                onClick={() => toast.success("Opening Aadhar document…")}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-green-300 dark:hover:border-green-500/50 text-slate-700 dark:text-slate-200 text-xs font-semibold"
              >
                View Aadhar <Eye className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </SectionCard>
      </div>

      {/* Row 2: Contact + Vehicle + Additional */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mt-5">
        <SectionCard title="Contact Details" icon={Phone} iconTint="green" testId="sec-contact">
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            <KV label="Mobile Number" value={user.contact?.mobile} verified={user.contact?.mobile_verified} />
            <KV label="Alternate Number" value={user.contact?.alternate} />
            <KV label="Email" value={user.contact?.email} verified={user.contact?.email_verified} />
          </div>
        </SectionCard>

        <SectionCard title="Vehicle Details" icon={Car} iconTint="green" testId="sec-vehicle">
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            <KV label="Vehicle Number" value={user.vehicle?.number} verified={user.vehicle?.verified} mono />
            <KV label="Vehicle Type" value={user.vehicle?.type} />
            <KV label="Color" value={user.vehicle?.color} />
            <KV label="RC Number" value={user.vehicle?.rc_number} mono />
            <div className="flex items-center justify-between py-2 text-sm">
              <span className="text-slate-500 dark:text-slate-400 text-[13px]">Vehicle Document</span>
              <button
                onClick={() => toast.success("Opening RC document…")}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-green-300 dark:hover:border-green-500/50 text-slate-700 dark:text-slate-200 text-xs font-semibold"
              >
                View RC <Eye className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </SectionCard>

        <SectionCard
          title="Additional Information"
          icon={Info}
          iconTint="green"
          testId="sec-additional"
        >
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            <div className="flex items-center justify-between py-2 text-sm">
              <span className="text-slate-500 dark:text-slate-400 text-[13px]">ID Proof (Other than Aadhar)</span>
              <div className="flex items-center gap-2">
                <span className="text-slate-900 dark:text-slate-100 font-medium">{user.additional?.id_proof}</span>
                <button
                  onClick={() => toast.success("Opening document…")}
                  className="inline-flex items-center gap-1 px-2 py-1 rounded-md border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-[11px]"
                >
                  View <Eye className="w-3 h-3" />
                </button>
              </div>
            </div>
            <KV label="PAN Number" value={user.additional?.pan_number} verified={user.additional?.pan_verified} mono />
            <KV label="Uniform Size" value={user.additional?.uniform_size} />
            <KV label="Remarks" value={user.additional?.remarks} />
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
