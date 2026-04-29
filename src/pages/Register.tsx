import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "@/context/AppContext";
import { PhoneFrame } from "@/components/PhoneFrame";
import { StatusBar } from "@/components/StatusBar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Shield, ArrowRight } from "lucide-react";
import { toast } from "sonner";

export default function Register() {
  const nav = useNavigate();
  const { setUser } = useApp();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [confirmPhone, setConfirmPhone] = useState("");

  const submit = () => {
    if (name.trim().length < 2) return toast.error("Enter a valid name");
    if (!/^[6-9]\d{9}$/.test(phone)) return toast.error("Enter a valid 10-digit Indian number");
    if (phone !== confirmPhone) return toast.error("Phone numbers do not match");
    setUser(name.trim(), phone);
    toast.success("Welcome, " + name.split(" ")[0]);
    nav("/setup-pin");
  };

  return (
    <PhoneFrame>
      <StatusBar />
      <div className="px-6 pt-8 pb-6 h-[calc(100%-32px)] overflow-y-auto bg-hero">
        <div className="flex flex-col items-center mb-8 animate-slide-up">
          <div className="relative mb-4">
            <div className="absolute inset-0 bg-gradient-primary rounded-2xl blur-xl opacity-60 animate-pulse-dot" />
            <div className="relative w-20 h-20 rounded-2xl bg-gradient-primary flex items-center justify-center shadow-glow">
              <Shield className="w-10 h-10 text-primary-foreground" strokeWidth={2.5} />
            </div>
          </div>
          <h1 className="text-3xl font-bold tracking-tight">PinGuard <span className="text-gradient">AI</span></h1>
          <p className="text-sm text-muted-foreground mt-1">Smart Theft Detection System</p>
        </div>

        <div className="space-y-5 animate-slide-up">
          <div>
            <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2 block">Full Name</label>
            <Input value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Arjun Kumar"
              className="h-12 bg-card border-border/50 rounded-xl" />
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2 block">Phone Number</label>
            <div className="flex gap-2">
              <div className="h-12 px-4 flex items-center bg-card border border-border/50 rounded-xl text-sm font-medium">+91</div>
              <Input value={phone} onChange={e => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                placeholder="98xxxxxxxx" inputMode="numeric"
                className="h-12 bg-card border-border/50 rounded-xl flex-1" />
            </div>
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2 block">Confirm Phone</label>
            <div className="flex gap-2">
              <div className="h-12 px-4 flex items-center bg-card border border-border/50 rounded-xl text-sm font-medium">+91</div>
              <Input value={confirmPhone} onChange={e => setConfirmPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                placeholder="Re-enter number" inputMode="numeric"
                className="h-12 bg-card border-border/50 rounded-xl flex-1" />
            </div>
          </div>

          <Button onClick={submit} className="w-full h-12 rounded-xl bg-gradient-primary text-primary-foreground font-semibold shadow-glow hover:opacity-90 mt-4">
            Continue <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
          <p className="text-[10px] text-center text-muted-foreground leading-relaxed px-4">
            By continuing you agree to PinGuard AI's behavioral monitoring for theft protection.
          </p>
        </div>
      </div>
    </PhoneFrame>
  );
}
