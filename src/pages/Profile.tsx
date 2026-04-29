import { useNavigate } from "react-router-dom";
import { useApp } from "@/context/AppContext";
import { PhoneFrame } from "@/components/PhoneFrame";
import { StatusBar } from "@/components/StatusBar";
import { BottomNav } from "@/components/BottomNav";
import { ArrowLeft, Phone, Shield, Users, KeyRound, LogOut, ChevronRight, BadgeCheck } from "lucide-react";
import { toast } from "sonner";

export default function Profile() {
  const nav = useNavigate();
  const { name, phone, contacts, reset } = useApp();
  const firstName = name.split(" ")[0] || "User";

  const logout = () => {
    reset();
    toast.success("Logged out successfully");
    nav("/register");
  };

  return (
    <PhoneFrame>
      <StatusBar />
      <div className="px-5 pt-4 pb-24 h-[calc(100%-32px)] overflow-y-auto bg-hero">
        <div className="flex items-center gap-3 mb-5">
          <button onClick={() => nav("/dashboard")} className="w-9 h-9 rounded-full glass flex items-center justify-center">
            <ArrowLeft className="w-4 h-4" />
          </button>
          <h1 className="text-lg font-bold">Profile</h1>
        </div>

        {/* Profile card */}
        <div className="relative glass rounded-3xl p-6 mb-5 overflow-hidden text-center animate-slide-up">
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/20 rounded-full blur-3xl" />
          <div className="relative">
            <div className="relative inline-block">
              <div className="w-20 h-20 rounded-full bg-gradient-primary flex items-center justify-center text-3xl font-bold text-primary-foreground shadow-glow mx-auto">
                {firstName[0]?.toUpperCase()}
              </div>
              <BadgeCheck className="absolute -bottom-1 -right-1 w-6 h-6 text-primary fill-primary/20" />
            </div>
            <h2 className="mt-3 text-xl font-bold">{name || "User"}</h2>
            <p className="text-xs text-muted-foreground flex items-center justify-center gap-1 mt-1">
              <Phone className="w-3 h-3" /> +91 {phone}
            </p>
            <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/30">
              <Shield className="w-3 h-3 text-primary" />
              <span className="text-[10px] font-bold uppercase tracking-wider text-primary">Premium Protected</span>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-2 mb-5">
          <div className="glass rounded-2xl p-3 text-center">
            <p className="text-lg font-bold">{contacts.length}</p>
            <p className="text-[9px] uppercase tracking-wider text-muted-foreground">Trusted</p>
          </div>
          <div className="glass rounded-2xl p-3 text-center">
            <p className="text-lg font-bold text-primary">24/7</p>
            <p className="text-[9px] uppercase tracking-wider text-muted-foreground">Monitor</p>
          </div>
          <div className="glass rounded-2xl p-3 text-center">
            <p className="text-lg font-bold text-emerald-400">100%</p>
            <p className="text-[9px] uppercase tracking-wider text-muted-foreground">Secured</p>
          </div>
        </div>

        {/* Settings list */}
        <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold mb-2 px-1">Account</p>
        <div className="glass rounded-2xl divide-y divide-border/40 mb-5">
          <button onClick={() => nav("/contacts")} className="w-full flex items-center gap-3 p-4 hover:bg-secondary/30 transition">
            <div className="w-9 h-9 rounded-xl bg-primary/15 flex items-center justify-center">
              <Users className="w-4 h-4 text-primary" />
            </div>
            <div className="flex-1 text-left">
              <p className="text-sm font-semibold">Trusted Contacts</p>
              <p className="text-[11px] text-muted-foreground">Manage emergency numbers</p>
            </div>
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
          </button>
          <button onClick={() => nav("/setup-pin")} className="w-full flex items-center gap-3 p-4 hover:bg-secondary/30 transition">
            <div className="w-9 h-9 rounded-xl bg-accent/15 flex items-center justify-center">
              <KeyRound className="w-4 h-4 text-accent" />
            </div>
            <div className="flex-1 text-left">
              <p className="text-sm font-semibold">Change Security PIN</p>
              <p className="text-[11px] text-muted-foreground">6–8 digit secure PIN</p>
            </div>
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
          </button>
        </div>

        <button onClick={logout}
          className="w-full glass rounded-2xl p-4 flex items-center gap-3 hover:bg-destructive/10 transition active:scale-[0.98] border-destructive/30">
          <div className="w-9 h-9 rounded-xl bg-destructive/15 flex items-center justify-center">
            <LogOut className="w-4 h-4 text-destructive" />
          </div>
          <div className="flex-1 text-left">
            <p className="text-sm font-semibold text-destructive">Log Out</p>
            <p className="text-[11px] text-muted-foreground">Sign out from PinGuard AI</p>
          </div>
        </button>

        <p className="mt-6 text-center text-[10px] text-muted-foreground">PinGuard AI · v1.0.0</p>
      </div>
      <BottomNav />
    </PhoneFrame>
  );
}
