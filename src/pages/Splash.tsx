import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { PhoneFrame } from "@/components/PhoneFrame";
import { Shield } from "lucide-react";

export default function Splash() {
  const nav = useNavigate();
  useEffect(() => {
    const t = setTimeout(() => nav("/register"), 2600);
    return () => clearTimeout(t);
  }, [nav]);

  return (
    <PhoneFrame>
      <div className="relative h-full w-full bg-hero flex flex-col items-center justify-center overflow-hidden">
        {/* ambient blobs */}
        <div className="absolute -top-20 -left-20 w-72 h-72 bg-primary/30 rounded-full blur-3xl animate-pulse-dot" />
        <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-accent/20 rounded-full blur-3xl animate-pulse-dot" />

        {/* logo */}
        <div className="relative animate-slide-up">
          <div className="absolute inset-0 rounded-full bg-primary/40 animate-ripple" />
          <div className="absolute inset-0 rounded-full bg-primary/30 animate-ripple" style={{ animationDelay: "0.6s" }} />
          <div className="relative w-28 h-28 rounded-3xl bg-gradient-primary flex items-center justify-center shadow-glow">
            <Shield className="w-14 h-14 text-primary-foreground" strokeWidth={2.5} />
          </div>
        </div>

        <h1 className="mt-8 text-4xl font-bold tracking-tight animate-slide-up" style={{ animationDelay: "0.3s", animationFillMode: "backwards" }}>
          PinGuard <span className="text-gradient">AI</span>
        </h1>
        <p className="mt-2 text-sm text-muted-foreground animate-slide-up" style={{ animationDelay: "0.6s", animationFillMode: "backwards" }}>
          Smart Theft Detection System
        </p>

        <div className="absolute bottom-10 flex items-center gap-1.5 animate-slide-up" style={{ animationDelay: "1s", animationFillMode: "backwards" }}>
          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse-dot" />
          <span className="w-1.5 h-1.5 rounded-full bg-primary/60 animate-pulse-dot" style={{ animationDelay: "0.2s" }} />
          <span className="w-1.5 h-1.5 rounded-full bg-primary/30 animate-pulse-dot" style={{ animationDelay: "0.4s" }} />
        </div>
      </div>
    </PhoneFrame>
  );
}
