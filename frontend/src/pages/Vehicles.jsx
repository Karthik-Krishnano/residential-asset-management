import { useEffect, useState } from "react";
import { Car, Bike, Plus, MoreVertical, Loader2 } from "lucide-react";
import api from "@/lib/api";
import PageHeader from "@/components/PageHeader";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function Vehicles() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ plate: "", make: "", model: "", color: "", type: "Car" });

  useEffect(() => {
    api
      .get("/vehicles")
      .then((r) => setItems(r.data))
      .finally(() => setLoading(false));
  }, []);

  const onAdd = (e) => {
    e.preventDefault();
    if (!form.plate || !form.make) {
      toast.error("Please enter at least plate & make");
      return;
    }
    const newItem = { ...form, id: `veh-${Date.now()}`, year: new Date().getFullYear(), status: "active" };
    setItems((prev) => [newItem, ...prev]);
    setOpen(false);
    setForm({ plate: "", make: "", model: "", color: "", type: "Car" });
    toast.success("Vehicle registered");
  };

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
      <PageHeader
        title="My Vehicles"
        subtitle="Registered vehicles for Flat A-504"
        action={
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <button
                data-testid="add-vehicle-btn"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-green-600 hover:bg-green-700 text-white text-sm font-semibold transition-colors"
              >
                <Plus className="w-4 h-4" /> Add Vehicle
              </button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle className="font-display">Register a vehicle</DialogTitle>
              </DialogHeader>
              <form onSubmit={onAdd} className="space-y-3">
                <div>
                  <Label htmlFor="plate">License plate</Label>
                  <Input id="plate" data-testid="vehicle-plate" value={form.plate} onChange={(e) => setForm({ ...form, plate: e.target.value.toUpperCase() })} placeholder="DL 8C AB 1234" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label htmlFor="make">Make</Label>
                    <Input id="make" data-testid="vehicle-make" value={form.make} onChange={(e) => setForm({ ...form, make: e.target.value })} placeholder="Honda" />
                  </div>
                  <div>
                    <Label htmlFor="model">Model</Label>
                    <Input id="model" data-testid="vehicle-model" value={form.model} onChange={(e) => setForm({ ...form, model: e.target.value })} placeholder="City" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label htmlFor="color">Color</Label>
                    <Input id="color" data-testid="vehicle-color" value={form.color} onChange={(e) => setForm({ ...form, color: e.target.value })} placeholder="Pearl White" />
                  </div>
                  <div>
                    <Label htmlFor="type">Type</Label>
                    <Select value={form.type} onValueChange={(v) => setForm({ ...form, type: v })}>
                      <SelectTrigger data-testid="vehicle-type"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Car">Car</SelectItem>
                        <SelectItem value="Bike">Bike</SelectItem>
                        <SelectItem value="Scooter">Scooter</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <DialogFooter>
                  <button type="submit" data-testid="vehicle-submit" className="px-4 py-2.5 rounded-xl bg-green-600 hover:bg-green-700 text-white text-sm font-semibold">
                    Register vehicle
                  </button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        }
      />

      {loading ? (
        <div className="flex items-center justify-center py-20 text-slate-400"><Loader2 className="w-5 h-5 animate-spin mr-2" /> Loading vehicles…</div>
      ) : (
        <div data-testid="vehicles-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((v, i) => (
            <div
              key={v.id}
              data-testid={`vehicle-card-${v.id}`}
              style={{ animationDelay: `${i * 60}ms` }}
              className="lift fade-up bg-white rounded-2xl border border-slate-200 p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${v.type === "Car" ? "bg-blue-50 text-blue-700" : "bg-violet-50 text-violet-700"}`}>
                  {v.type === "Car" ? <Car className="w-5 h-5" /> : <Bike className="w-5 h-5" />}
                </div>
                <button className="text-slate-400 hover:text-slate-700"><MoreVertical className="w-4 h-4" /></button>
              </div>
              <div className="mt-4 font-mono font-bold text-xl tracking-wider text-slate-900">{v.plate}</div>
              <div className="text-sm text-slate-600 mt-1">{v.make} {v.model}</div>
              <div className="mt-4 flex items-center gap-3 text-xs">
                <span className="px-2 py-1 rounded-full bg-slate-50 border border-slate-200 text-slate-600">{v.color}</span>
                <span className="px-2 py-1 rounded-full bg-slate-50 border border-slate-200 text-slate-600">{v.year}</span>
                <span className="px-2 py-1 rounded-full bg-green-50 text-green-700 border border-green-200 font-medium ml-auto">Active</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
