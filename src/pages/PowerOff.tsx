import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { PhoneFrame } from "@/components/PhoneFrame";
import { StatusBar } from "@/components/StatusBar";
import { Power, AlertTriangle } from "lucide-react";

export default function PowerOff() {
  const nav = useNavigate();
  const [held, setHeld] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!held) { setProgress(0); return; }
    const i = setInterval(() => {
      setProgress(p => {
        if (p >= 100) { clearInterval(i); nav("/pin-challenge?from=power"); return 100; }
        return p + 4;
      });
    }, 40);
    return () => clearInterval(i);
  }, [held, nav]);

  return (
    <PhoneFrame>
      <StatusBar />
      <div className="h-[calc(100%-32px)] bg-gradient-to-b from-[hsl(232_40%_8%)] to-black flex flex-col items-center justify-center p-6">
        <div className="text-center mb-12">
          <AlertTriangle className="w-8 h-8 text-warning mx-auto mb-2 animate-pulse-dot" />
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Hold to Power Off</p>
          <p className="text-[10px] text-primary mt-2">PinGuard AI · Verifying owner</p>
        </div>

        <button
          onMouseDown={() => setHeld(true)} onMouseUp={() => setHeld(false)} onMouseLeave={() => setHeld(false)}
          onTouchStart={() => setHeld(true)} onTouchEnd={() => setHeld(false)}
          className="relative w-44 h-44 rounded-full flex items-center justify-center select-none">
          <svg className="absolute inset-0 -rotate-90" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="46" fill="none" stroke="hsl(var(--border))" strokeWidth="3" />
            <circle cx="50" cy="50" r="46" fill="none" stroke="hsl(var(--danger))" strokeWidth="3"
              strokeDasharray={`${progress * 2.89} 1000`} strokeLinecap="round"
              style={{ transition: "stroke-dasharray 0.04s linear", filter: "drop-shadow(0 0 8px hsl(var(--danger)))" }} />
          </svg>
          <div className="w-32 h-32 rounded-full bg-gradient-danger flex items-center justify-center shadow-danger active:scale-95 transition-transform">
            <Power className="w-14 h-14 text-white" strokeWidth={2.5} />
          </div>
        </button>

        <p className="mt-12 text-sm text-muted-foreground text-center max-w-xs">
          {held ? "Hold to confirm shutdown..." : "Press and hold the power button"}
        </p>
        <button onClick={() => nav("/dashboard")} className="mt-6 text-xs text-primary underline-offset-4 hover:underline">
          Cancel
        </button>
      </div>
    </PhoneFrame>
  );
}
