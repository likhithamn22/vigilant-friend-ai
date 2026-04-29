import { useNavigate } from "react-router-dom";
import { useApp } from "@/context/AppContext";
import { PhoneFrame } from "@/components/PhoneFrame";
import { StatusBar } from "@/components/StatusBar";
import { BottomNav } from "@/components/BottomNav";
import { Shield, Phone, Power, Activity, MapPin, Bell, ChevronRight, CheckCircle2 } from "lucide-react";

export default function Dashboard() {
  const nav = useNavigate();
  const { name, contacts, alerts } = useApp();
  const firstName = name.split(" ")[0] || "User";

  return (
    <PhoneFrame>
      <StatusBar />
      <div className="px-5 pt-4 pb-24 h-[calc(100%-32px)] overflow-y-auto bg-hero">
        <div className="flex items-center justify-between mb-5">
          <div>
            <p className="text-xs text-muted-foreground">Welcome back</p>
            <h1 className="text-xl font-bold">{firstName}</h1>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => nav("/notifications")}
              className="relative w-10 h-10 rounded-full glass flex items-center justify-center">
              <Bell className="w-4 h-4" />
              {alerts.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-destructive text-white text-[9px] font-bold flex items-center justify-center">
                  {alerts.length}
                </span>
              )}
            </button>
            <button onClick={() => nav("/profile")}
              className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center font-bold text-primary-foreground shadow-glow">
              {firstName[0]?.toUpperCase()}
            </button>
          </div>
        </div>

        {/* Shield status */}
        <div className="relative glass rounded-3xl p-6 mb-5 overflow-hidden animate-slide-up">
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/20 rounded-full blur-3xl" />
          <div className="relative flex items-center gap-4">
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-primary/40 animate-ripple" />
              <div className="relative w-16 h-16 rounded-full bg-gradient-primary flex items-center justify-center shadow-glow animate-pulse-dot">
                <Shield className="w-8 h-8 text-primary-foreground" strokeWidth={2.5} />
              </div>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-primary font-semibold flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" /> Active
              </p>
              <p className="text-lg font-bold mt-0.5">Protection Enabled</p>
              <p className="text-xs text-muted-foreground">AI monitoring behavioral triggers</p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-3 mb-5">
          <div className="glass rounded-2xl p-4">
            <Activity className="w-5 h-5 text-primary mb-2" />
            <p className="text-2xl font-bold">{alerts.length}</p>
            <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Alerts</p>
          </div>
          <div className="glass rounded-2xl p-4">
            <Bell className="w-5 h-5 text-accent mb-2" />
            <p className="text-2xl font-bold">{contacts.length}</p>
            <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Contacts</p>
          </div>
        </div>

        {/* Simulate triggers */}
        <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold mb-2 px-1">Simulate Threat</p>
        <div className="space-y-2 mb-5">
          <button onClick={() => nav("/incoming-call")}
            className="w-full glass rounded-2xl p-4 flex items-center gap-3 hover:bg-secondary/30 transition-all active:scale-[0.98]">
            <div className="w-10 h-10 rounded-xl bg-gradient-danger flex items-center justify-center">
              <Phone className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1 text-left">
              <p className="font-semibold text-sm">Incoming Call Trigger</p>
              <p className="text-[11px] text-muted-foreground">Owner calls — thief rejects 2x</p>
            </div>
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
          </button>
          <button onClick={() => nav("/power-off")}
            className="w-full glass rounded-2xl p-4 flex items-center gap-3 hover:bg-secondary/30 transition-all active:scale-[0.98]">
            <div className="w-10 h-10 rounded-xl bg-gradient-danger flex items-center justify-center">
              <Power className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1 text-left">
              <p className="font-semibold text-sm">Power-Off Attempt</p>
              <p className="text-[11px] text-muted-foreground">Thief tries to switch off</p>
            </div>
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
          </button>
        </div>

        {/* Recent alerts */}
        <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold mb-2 px-1">Recent Alerts</p>
        <div className="space-y-2">
          {alerts.length === 0 && (
            <div className="glass rounded-2xl p-6 text-center">
              <MapPin className="w-6 h-6 text-muted-foreground mx-auto mb-2" />
              <p className="text-xs text-muted-foreground">No alerts yet. You're safe.</p>
            </div>
          )}
          {alerts.map(a => (
            <div key={a.id} className="glass rounded-2xl p-3 flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-destructive/20 flex items-center justify-center">
                <MapPin className="w-4 h-4 text-destructive" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold">{a.type}</p>
                <p className="text-[10px] text-muted-foreground font-mono truncate">
                  {a.lat.toFixed(4)}, {a.lng.toFixed(4)} · {new Date(a.time).toLocaleTimeString()}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <BottomNav />
    </PhoneFrame>
  );
}
