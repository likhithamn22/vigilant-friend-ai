import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "@/context/AppContext";
import { PhoneFrame } from "@/components/PhoneFrame";
import { StatusBar } from "@/components/StatusBar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Shield, ArrowRight, Phone, Pencil } from "lucide-react";
import { toast } from "sonner";

export default function Register() {
  const nav = useNavigate();
  const { setUser } = useApp();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [showConfirm, setShowConfirm] = useState(false);

  const open = () => {
    if (name.trim().length < 2) return toast.error("Enter a valid name");
    if (!/^[6-9]\d{9}$/.test(phone)) return toast.error("Enter a valid 10-digit Indian number");
    setShowConfirm(true);
  };

  const confirm = () => {
    setUser(name.trim(), phone);
    setShowConfirm(false);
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
            <p className="text-[10px] text-muted-foreground mt-1.5 ml-1">We'll ask you to confirm this number on the next step.</p>
          </div>

          <Button onClick={open} className="w-full h-12 rounded-xl bg-gradient-primary text-primary-foreground font-semibold shadow-glow hover:opacity-90 mt-4">
            Continue <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
          <p className="text-[10px] text-center text-muted-foreground leading-relaxed px-4">
            By continuing you agree to PinGuard AI's behavioral monitoring for theft protection.
          </p>
        </div>
      </div>

      <Dialog open={showConfirm} onOpenChange={setShowConfirm}>
        <DialogContent className="max-w-[340px] rounded-2xl glass border-border/50">
          <DialogHeader>
            <div className="mx-auto w-14 h-14 rounded-2xl bg-gradient-primary flex items-center justify-center shadow-glow mb-2">
              <Phone className="w-7 h-7 text-primary-foreground" />
            </div>
            <DialogTitle className="text-center text-lg">Confirm your number</DialogTitle>
            <DialogDescription className="text-center">
              Is this the number you want to register?
            </DialogDescription>
          </DialogHeader>
          <div className="my-2 py-3 rounded-xl bg-secondary/40 border border-border/50 text-center">
            <p className="text-xs text-muted-foreground uppercase tracking-wider">Phone</p>
            <p className="text-2xl font-bold tracking-wide mt-0.5">+91 {phone}</p>
            <p className="text-xs text-muted-foreground mt-0.5">{name}</p>
          </div>
          <DialogFooter className="flex-row gap-2 sm:gap-2">
            <Button variant="outline" onClick={() => setShowConfirm(false)} className="flex-1 h-11 rounded-xl">
              <Pencil className="w-3.5 h-3.5 mr-1" /> Edit
            </Button>
            <Button onClick={confirm} className="flex-1 h-11 rounded-xl bg-gradient-primary text-primary-foreground font-semibold">
              Confirm
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </PhoneFrame>
  );
}
