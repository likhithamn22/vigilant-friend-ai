import { useNavigate } from "react-router-dom";
import { useApp } from "@/context/AppContext";
import { PhoneFrame } from "@/components/PhoneFrame";
import { StatusBar } from "@/components/StatusBar";
import { BottomNav } from "@/components/BottomNav";
import { ArrowLeft, Bell, MapPin, ShieldCheck, AlertTriangle, Trash2 } from "lucide-react";

export default function Notifications() {
  const nav = useNavigate();
  const { alerts, contacts } = useApp();

  const systemNotes = [
    { icon: ShieldCheck, color: "text-primary", bg: "bg-primary/15", title: "Protection Active", body: "AI behavioral monitoring is online.", time: "Just now" },
    { icon: Bell, color: "text-accent", bg: "bg-accent/15", title: `${contacts.length} Trusted Contacts Synced`, body: "Emergency channel ready.", time: "2m ago" },
  ];

  return (
    <PhoneFrame>
      <StatusBar />
      <div className="px-5 pt-4 pb-24 h-[calc(100%-32px)] overflow-y-auto bg-hero">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <button onClick={() => nav("/dashboard")} className="w-9 h-9 rounded-full glass flex items-center justify-center">
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div>
              <h1 className="text-lg font-bold">Notifications</h1>
              <p className="text-[11px] text-muted-foreground">{alerts.length + systemNotes.length} updates</p>
            </div>
          </div>
          <button className="w-9 h-9 rounded-full glass flex items-center justify-center text-muted-foreground">
            <Trash2 className="w-4 h-4" />
          </button>
        </div>

        {/* Threat alerts */}
        {alerts.length > 0 && (
          <>
            <p className="text-[10px] uppercase tracking-wider text-destructive font-bold mb-2 px-1 flex items-center gap-1">
              <AlertTriangle className="w-3 h-3" /> Threat Alerts
            </p>
            <div className="space-y-2 mb-5">
              {alerts.map(a => (
                <div key={a.id} className="glass rounded-2xl p-4 border border-destructive/30 animate-slide-up">
                  <div className="flex items-start gap-3">
                    <div className="relative">
                      <div className="absolute inset-0 rounded-xl bg-destructive/30 animate-ripple" />
                      <div className="relative w-10 h-10 rounded-xl bg-gradient-danger flex items-center justify-center">
                        <MapPin className="w-5 h-5 text-white" />
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-bold text-destructive">{a.type}</p>
                        <span className="text-[10px] text-muted-foreground flex-shrink-0">{new Date(a.time).toLocaleTimeString()}</span>
                      </div>
                      <p className="text-[11px] text-muted-foreground mt-0.5">SMS dispatched to {contacts.length} contact{contacts.length !== 1 ? "s" : ""}.</p>
                      <p className="text-[10px] font-mono text-muted-foreground mt-1">{a.lat.toFixed(4)}°N, {a.lng.toFixed(4)}°E</p>
                      <button onClick={() => nav("/tracking")}
                        className="mt-2 text-[11px] font-semibold text-primary hover:underline">
                        View live location →
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* System */}
        <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-bold mb-2 px-1">System</p>
        <div className="space-y-2">
          {systemNotes.map((n, i) => (
            <div key={i} className="glass rounded-2xl p-3 flex items-start gap-3 animate-slide-up">
              <div className={`w-9 h-9 rounded-xl ${n.bg} flex items-center justify-center flex-shrink-0`}>
                <n.icon className={`w-4 h-4 ${n.color}`} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-semibold">{n.title}</p>
                  <span className="text-[10px] text-muted-foreground">{n.time}</span>
                </div>
                <p className="text-[11px] text-muted-foreground mt-0.5">{n.body}</p>
              </div>
            </div>
          ))}
        </div>

        {alerts.length === 0 && (
          <div className="mt-6 glass rounded-2xl p-6 text-center">
            <Bell className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
            <p className="text-sm font-semibold">All quiet</p>
            <p className="text-[11px] text-muted-foreground">No threat alerts. Your device is safe.</p>
          </div>
        )}
      </div>
      <BottomNav />
    </PhoneFrame>
  );
}
