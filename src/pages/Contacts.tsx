import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp, Contact } from "@/context/AppContext";
import { PhoneFrame } from "@/components/PhoneFrame";
import { StatusBar } from "@/components/StatusBar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Users, Plus, Trash2, ShieldCheck } from "lucide-react";
import { toast } from "sonner";

export default function Contacts() {
  const nav = useNavigate();
  const { setContacts } = useApp();
  const [list, setList] = useState<Contact[]>([
    { name: "Mom", phone: "9876543210" },
  ]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const add = () => {
    if (name.trim().length < 2) return toast.error("Enter contact name");
    if (!/^[6-9]\d{9}$/.test(phone)) return toast.error("Invalid Indian number");
    setList([...list, { name: name.trim(), phone }]);
    setName(""); setPhone("");
    toast.success("Contact added");
  };
  const remove = (i: number) => setList(list.filter((_, idx) => idx !== i));

  const finish = () => {
    if (list.length === 0) return toast.error("Add at least one contact");
    setContacts(list);
    nav("/dashboard");
  };

  return (
    <PhoneFrame>
      <StatusBar />
      <div className="px-6 pt-6 pb-6 h-[calc(100%-32px)] flex flex-col bg-hero overflow-y-auto">
        <div className="text-center mb-5 animate-slide-up">
          <div className="inline-flex w-14 h-14 rounded-2xl bg-gradient-primary items-center justify-center shadow-glow mb-2">
            <Users className="w-7 h-7 text-primary-foreground" />
          </div>
          <h2 className="text-xl font-bold">Trusted Contacts</h2>
          <p className="text-xs text-muted-foreground mt-1">Alerts will be sent to these numbers</p>
        </div>

        <div className="space-y-2 mb-4">
          {list.map((c, i) => (
            <div key={i} className="glass rounded-2xl p-3 flex items-center gap-3 animate-slide-up">
              <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center text-primary-foreground font-bold">
                {c.name[0].toUpperCase()}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm truncate">{c.name}</p>
                <p className="text-xs text-muted-foreground">+91 {c.phone}</p>
              </div>
              <button onClick={() => remove(i)} className="p-2 rounded-lg hover:bg-destructive/10 text-destructive">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        <div className="glass rounded-2xl p-3 space-y-2 mb-4">
          <Input value={name} onChange={e => setName(e.target.value)} placeholder="Contact name"
            className="h-10 bg-background/50 border-border/50 rounded-lg text-sm" />
          <div className="flex gap-2">
            <div className="h-10 px-3 flex items-center bg-background/50 border border-border/50 rounded-lg text-xs font-medium">+91</div>
            <Input value={phone} onChange={e => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
              placeholder="10-digit number" inputMode="numeric"
              className="h-10 bg-background/50 border-border/50 rounded-lg text-sm flex-1" />
            <Button onClick={add} size="icon" className="h-10 w-10 rounded-lg bg-primary text-primary-foreground">
              <Plus className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <Button onClick={finish} className="mt-auto w-full h-12 rounded-xl bg-gradient-primary text-primary-foreground font-semibold shadow-glow">
          <ShieldCheck className="mr-2 w-4 h-4" /> Activate Protection
        </Button>
      </div>
    </PhoneFrame>
  );
}
