import { useState } from "react";
import { LifeBuoy, Phone, Mail, MessageCircle, Send, ShieldAlert } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQS = [
  {
    q: "How do I pre-approve a visitor?",
    a: "Tap Pre-Approve Visitor on the dashboard, enter your guest's name and timeslot, and we'll send them a one-time QR pass for a frictionless gate entry.",
  },
  {
    q: "Where can I see who entered the gate?",
    a: "Open Access Logs from the sidebar (or 'More' on mobile). You'll find every entry/exit with direction, gate, and time.",
  },
  {
    q: "Can I register more than one vehicle?",
    a: "Yes. Go to My Vehicles → Add Vehicle. You can add cars, bikes and scooters with their plate, color and type.",
  },
  {
    q: "How do I book an amenity like the clubhouse?",
    a: "Visit Amenities, choose the facility and tap Book / Reserve. The slot will be confirmed via email within a few minutes.",
  },
];

const CONTACTS = [
  { label: "24×7 Security Helpline", value: "1800-200-7777", icon: ShieldAlert, color: "bg-red-100 text-red-700" },
  { label: "Estate Manager", value: "+91 98765 11122", icon: Phone, color: "bg-green-100 text-green-700" },
  { label: "Maintenance Desk", value: "maintenance@greenmeadows.com", icon: Mail, color: "bg-blue-100 text-blue-700" },
  { label: "Resident WhatsApp", value: "Join community group", icon: MessageCircle, color: "bg-emerald-100 text-emerald-700" },
];

export default function Support() {
  const [form, setForm] = useState({ subject: "", message: "" });

  const submit = (e) => {
    e.preventDefault();
    if (!form.subject || !form.message) {
      toast.error("Please add a subject and message");
      return;
    }
    toast.success("Ticket raised. Our team will reach out within 2 hours.");
    setForm({ subject: "", message: "" });
  };

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
      <PageHeader title="Support" subtitle="We're here to help you 24×7" />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Contacts */}
        <div className="lg:col-span-1 space-y-3">
          {CONTACTS.map((c, i) => {
            const Icon = c.icon;
            return (
              <div
                key={c.label}
                data-testid={`contact-${i}`}
                style={{ animationDelay: `${i * 60}ms` }}
                className="fade-up flex items-center gap-3 p-4 bg-white rounded-2xl border border-slate-200"
              >
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${c.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs text-slate-500">{c.label}</div>
                  <div className="font-semibold text-slate-900 truncate">{c.value}</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Form + FAQ */}
        <div className="lg:col-span-2 space-y-5">
          <form
            data-testid="support-form"
            onSubmit={submit}
            className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 fade-up"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-green-100 text-green-700 flex items-center justify-center"><LifeBuoy className="w-5 h-5" /></div>
              <h3 className="font-display font-bold text-lg text-slate-900">Raise a ticket</h3>
            </div>
            <div className="space-y-3">
              <div>
                <Label htmlFor="subject">Subject</Label>
                <Input id="subject" data-testid="support-subject" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} placeholder="Eg. Lift not working in Tower A" />
              </div>
              <div>
                <Label htmlFor="msg">Message</Label>
                <Textarea id="msg" data-testid="support-message" rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Describe your issue or request…" />
              </div>
              <button
                data-testid="support-submit"
                type="submit"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-green-600 hover:bg-green-700 text-white text-sm font-semibold"
              >
                <Send className="w-4 h-4" /> Send ticket
              </button>
            </div>
          </form>

          <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 fade-up">
            <h3 className="font-display font-bold text-lg text-slate-900 mb-3">Frequently asked questions</h3>
            <Accordion type="single" collapsible>
              {FAQS.map((f, i) => (
                <AccordionItem key={i} value={`item-${i}`} data-testid={`faq-${i}`}>
                  <AccordionTrigger className="text-left text-slate-900 font-medium">{f.q}</AccordionTrigger>
                  <AccordionContent className="text-slate-600">{f.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </div>
  );
}
