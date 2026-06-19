import { useEffect, useState } from "react";
import {
  Phone,
  Mail,
  Calendar,
  IdCard,
  Droplet,
  Briefcase,
  UserRound,
  Pencil,
  Plus,
  MoreVertical,
  Car,
  Bike,
  MapPin,
  Users,
  BadgeCheck,
  Camera,
  ShieldCheck,
  Loader2,
} from "lucide-react";
import { toast } from "sonner";
import api from "@/lib/api";
import { useAuth } from "@/context/AuthContext";

function VerifiedPill() {
  return (
    <span className="inline-flex items-center gap-1 text-[10px] lg:text-[11px] font-semibold text-green-700 bg-green-50 border border-green-200 rounded-full px-2 py-0.5">
      <BadgeCheck className="w-3 h-3" /> Verified
    </span>
  );
}

function InfoLine({ icon: Icon, label, value, verified }) {
  return (
    <div className="flex items-start gap-3 py-2.5 border-b border-slate-100 last:border-b-0">
      <div className="w-7 h-7 rounded-lg bg-slate-50 text-slate-500 flex items-center justify-center shrink-0 mt-0.5">
        <Icon className="w-3.5 h-3.5" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-[11px] text-slate-500 leading-tight">{label}</div>
        <div className="flex items-center gap-2 mt-0.5">
          <span className="text-sm text-slate-900 font-medium truncate">{value}</span>
          {verified && <VerifiedPill />}
        </div>
      </div>
    </div>
  );
}

function SectionCard({ title, icon: Icon, iconTint = "green", action, children, testId }) {
  const tints = {
    green: "bg-green-50 text-green-700",
    blue: "bg-blue-50 text-blue-700",
    purple: "bg-violet-50 text-violet-700",
  };
  return (
    <div data-testid={testId} className="bg-white rounded-2xl border border-slate-200 p-5 lg:p-6 fade-up">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={`w-9 h-9 rounded-xl ${tints[iconTint]} flex items-center justify-center`}>
            <Icon className="w-4 h-4" />
          </div>
          <h3 className="font-display font-bold text-base lg:text-lg text-slate-900">{title}</h3>
        </div>
        {action}
      </div>
      {children}
    </div>
  );
}

function VehicleRow({ v }) {
  return (
    <div data-testid={`profile-vehicle-${v.id}`} className="flex items-center gap-4 py-3 border-b border-slate-100 last:border-b-0">
      <div className={`w-16 h-12 rounded-lg flex items-center justify-center shrink-0 ${v.type === "Car" ? "bg-blue-50 text-blue-700" : "bg-slate-100 text-slate-700"}`}>
        {v.type === "Car" ? <Car className="w-7 h-7" /> : <Bike className="w-7 h-7" />}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="font-mono font-bold text-slate-900 text-[15px] tracking-wide">{v.plate}</span>
          {v.primary && (
            <span className="inline-flex items-center text-[10px] font-semibold bg-green-100 text-green-700 rounded-full px-2 py-0.5">
              Primary
            </span>
          )}
        </div>
        <div className="text-[13px] text-slate-600 mt-0.5">{v.model}</div>
        <div className="text-[11px] text-slate-400 mt-0.5">{v.color}</div>
      </div>
      <button className="text-slate-400 hover:text-slate-700 p-1 rounded-md hover:bg-slate-50">
        <MoreVertical className="w-4 h-4" />
      </button>
    </div>
  );
}

const RELATION_TINTS = {
  purple: "bg-violet-100 text-violet-700",
  blue: "bg-blue-100 text-blue-700",
  pink: "bg-pink-100 text-pink-700",
  green: "bg-green-100 text-green-700",
};

export default function Profile() {
  const { user: ctxUser } = useAuth();
  const [user, setUser] = useState(ctxUser);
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
          <h1 className="font-display font-bold text-2xl lg:text-3xl text-slate-900 tracking-tight">My Profile</h1>
          <p className="text-slate-500 mt-1 text-sm">Manage your personal information and preferences</p>
        </div>
        <button
          data-testid="edit-profile-btn"
          onClick={() => toast.success("Edit profile flow coming soon")}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-green-600 text-green-700 text-sm font-semibold hover:bg-green-50 transition-colors"
        >
          <Pencil className="w-3.5 h-3.5" /> Edit Profile
        </button>
      </div>

      {/* Hero card */}
      <div
        data-testid="profile-hero"
        className="bg-white rounded-2xl border border-slate-200 p-5 lg:p-7 fade-up"
      >
        <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr_1fr] gap-6 lg:gap-8">
          {/* Avatar block */}
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            <img
              src={user.avatar}
              alt={user.name}
              className="w-32 h-32 lg:w-36 lg:h-36 rounded-full object-cover ring-4 ring-white shadow"
            />
            <div className="mt-4 lg:mt-3">
              <div className="font-display font-bold text-2xl text-slate-900">{user.name}</div>
              <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-green-700 bg-green-50 border border-green-200 rounded-full px-2.5 py-1">
                <ShieldCheck className="w-3 h-3" /> Verified Resident
              </span>
              <div className="text-sm text-slate-700 font-medium mt-3">Flat {user.flat}, {user.tower}</div>
              <div className="text-xs text-slate-500">{user.property}</div>
            </div>
            <button
              onClick={() => toast.success("Open camera or upload photo")}
              data-testid="change-photo-btn"
              className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-200 hover:border-green-300 hover:bg-green-50 text-slate-600 text-xs font-medium transition-colors"
            >
              <Camera className="w-3.5 h-3.5" /> Change Photo
            </button>
          </div>

          {/* Column 1 of info */}
          <div className="space-y-0">
            <InfoLine icon={Phone} label="Phone" value={user.phone} verified={user.phone_verified} />
            <InfoLine icon={Mail} label="Email" value={user.email} verified={user.email_verified} />
            <InfoLine icon={UserRound} label="Emergency Contact" value={`${user.emergency_contact?.phone} (${user.emergency_contact?.name})`} />
            <InfoLine icon={Calendar} label="Date of Birth" value={user.dob} />
          </div>

          {/* Column 2 of info */}
          <div className="space-y-0">
            <InfoLine icon={Calendar} label="Move-in Date" value={user.move_in_date} />
            <InfoLine icon={IdCard} label="Resident ID" value={user.resident_id} />
            <InfoLine icon={Droplet} label="Blood Group" value={user.blood_group} />
            <InfoLine icon={Briefcase} label="Occupation" value={user.occupation} />
          </div>
        </div>
      </div>

      {/* Two-column section: Vehicles + Addresses */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mt-5">
        <SectionCard
          title="My Vehicles"
          icon={Phone}
          iconTint="blue"
          testId="profile-vehicles"
          action={
            <button
              onClick={() => toast.success("Vehicle manager")}
              className="px-3 py-1.5 rounded-lg border border-slate-200 hover:border-slate-300 text-slate-600 text-xs font-medium"
            >
              Manage
            </button>
          }
        >
          <div className="space-y-0">
            {(user.profile_vehicles || []).map((v) => <VehicleRow key={v.id} v={v} />)}
          </div>
          <button
            data-testid="add-vehicle-cta"
            onClick={() => toast.success("Add vehicle")}
            className="mt-4 w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl border-2 border-dashed border-slate-200 hover:border-green-300 hover:bg-green-50 text-slate-500 hover:text-green-700 text-sm font-medium transition-colors"
          >
            <Plus className="w-4 h-4" /> Add Vehicle
          </button>
        </SectionCard>

        <SectionCard
          title="My Addresses"
          icon={MapPin}
          iconTint="purple"
          testId="profile-addresses"
          action={
            <button
              onClick={() => toast.success("Address manager")}
              className="px-3 py-1.5 rounded-lg border border-slate-200 hover:border-slate-300 text-slate-600 text-xs font-medium"
            >
              Manage
            </button>
          }
        >
          {(user.profile_addresses || []).map((a) => (
            <div key={a.id} className="flex gap-3 p-4 rounded-xl bg-slate-50/60 border border-slate-100">
              <div className="w-9 h-9 rounded-lg bg-violet-100 text-violet-700 flex items-center justify-center shrink-0">
                <MapPin className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-semibold text-slate-900">{a.label}</span>
                  {a.primary && (
                    <span className="inline-flex items-center text-[10px] font-semibold bg-green-100 text-green-700 rounded-full px-2 py-0.5">
                      Primary
                    </span>
                  )}
                </div>
                {a.lines.map((l, i) => (
                  <div key={i} className="text-sm text-slate-600 mt-0.5">{l}</div>
                ))}
              </div>
            </div>
          ))}
          <button
            data-testid="add-address-cta"
            onClick={() => toast.success("Add address")}
            className="mt-4 w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl border-2 border-dashed border-slate-200 hover:border-green-300 hover:bg-green-50 text-slate-500 hover:text-green-700 text-sm font-medium transition-colors"
          >
            <Plus className="w-4 h-4" /> Add Additional Address
          </button>
        </SectionCard>
      </div>

      {/* Family Details */}
      <div className="mt-5">
        <SectionCard
          title="Family Details"
          icon={Users}
          iconTint="green"
          testId="profile-family"
          action={
            <button
              data-testid="add-member-btn"
              onClick={() => toast.success("Add member")}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-green-600 text-green-700 text-xs font-semibold hover:bg-green-50 transition-colors"
            >
              <Plus className="w-3.5 h-3.5" /> Add Member
            </button>
          }
        >
          <p className="text-xs text-slate-500 -mt-3 mb-3">Manage your family members and their relations</p>

          {/* Desktop table */}
          <table className="hidden sm:table w-full text-sm">
            <thead>
              <tr className="text-[11px] text-slate-500 font-medium uppercase tracking-wider">
                <th className="text-left py-2 font-medium">Member Name</th>
                <th className="text-left py-2 font-medium">Relation</th>
                <th className="text-left py-2 font-medium">Date of Birth</th>
                <th className="text-left py-2 font-medium">Phone Number</th>
                <th className="text-left py-2 font-medium">Status</th>
                <th className="text-right py-2 font-medium">Action</th>
              </tr>
            </thead>
            <tbody>
              {(user.family_details || []).map((m) => (
                <tr key={m.id} data-testid={`family-row-${m.id}`} className="border-t border-slate-100">
                  <td className="py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-emerald-100 to-green-200 flex items-center justify-center text-green-800 font-display font-bold text-xs">
                        {m.initials}
                      </div>
                      <span className="font-medium text-slate-900">{m.name}</span>
                    </div>
                  </td>
                  <td className="py-3">
                    <span className={`inline-flex items-center text-[11px] font-semibold rounded-full px-2.5 py-0.5 ${RELATION_TINTS[m.tint] || RELATION_TINTS.green}`}>
                      {m.relation}
                    </span>
                  </td>
                  <td className="py-3 text-slate-700">{m.dob}</td>
                  <td className="py-3 text-slate-700">{m.phone}</td>
                  <td className="py-3">
                    {m.verified && <VerifiedPill />}
                  </td>
                  <td className="py-3 text-right">
                    <button className="text-slate-400 hover:text-slate-700 p-1 rounded-md hover:bg-slate-50 inline-flex">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Mobile cards */}
          <div className="sm:hidden space-y-3">
            {(user.family_details || []).map((m) => (
              <div key={m.id} className="flex items-center gap-3 p-3 rounded-xl border border-slate-200">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-100 to-green-200 flex items-center justify-center text-green-800 font-display font-bold text-xs">
                  {m.initials}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-slate-900">{m.name}</div>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className={`inline-flex items-center text-[10px] font-semibold rounded-full px-2 py-0.5 ${RELATION_TINTS[m.tint] || RELATION_TINTS.green}`}>
                      {m.relation}
                    </span>
                    {m.verified && <VerifiedPill />}
                  </div>
                  <div className="text-[11px] text-slate-500 mt-1">{m.dob} · {m.phone}</div>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
