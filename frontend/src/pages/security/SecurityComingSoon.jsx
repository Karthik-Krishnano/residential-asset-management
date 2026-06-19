import { Construction } from "lucide-react";
import PageHeader from "@/components/PageHeader";

export default function SecurityComingSoon({ title, subtitle }) {
  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
      <PageHeader title={title} subtitle={subtitle} />
      <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-10 lg:p-14 flex flex-col items-center justify-center text-center">
        <div className="w-16 h-16 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center mb-4">
          <Construction className="w-8 h-8" />
        </div>
        <h2 className="font-display font-bold text-2xl text-slate-900">Module under construction</h2>
        <p className="text-sm text-slate-500 mt-2 max-w-md">
          This security module is part of the next release. Use the Dashboard to monitor real-time gate activity, distributions and recent events.
        </p>
      </div>
    </div>
  );
}
