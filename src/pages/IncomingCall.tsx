import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { PhoneFrame } from "@/components/PhoneFrame";
import { Phone, PhoneOff, Video, MessageSquare, UserCircle2 } from "lucide-react";
import { toast } from "sonner";

const RANDOM_NUMBER = "+91 78294 16503";

export default function IncomingCall() {
  const nav = useNavigate();
  const [rejectCount, setRejectCount] = useState(0);
  const [callActive, setCallActive] = useState(true);
  const [ringingMessage, setRingingMessage] = useState("Incoming call");

  useEffect(() => {
    if (rejectCount >= 2) {
      toast.error("Suspicious behavior detected", { description: "2 calls rejected — initiating security check" });
      setTimeout(() => nav("/pin-challenge?from=call"), 1200);
    }
  }, [rejectCount, nav]);

  const reject = () => {
    if (!callActive) return;
    const next = rejectCount + 1;
    setRejectCount(next);
    setCallActive(false);
    setRingingMessage(`Call rejected (${next}/2)`);
    if (next < 2) {
      setTimeout(() => { setCallActive(true); setRingingMessage("Incoming call"); }, 1500);
    }
  };

  return (
    <PhoneFrame>
      <div className="relative h-full overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-[hsl(232_40%_8%)] via-[hsl(232_45%_5%)] to-black" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,hsl(168_84%_52%/0.15),transparent_60%)]" />

        <div className="relative h-full flex flex-col items-center justify-between py-12 px-6 text-foreground">
          <div className="text-center mt-8">
            <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-1">{ringingMessage}</p>
            <p className="text-[10px] text-primary mt-1">PinGuard AI · Verified</p>
          </div>

          <div className="flex flex-col items-center">
            <div className="relative mb-6">
              {callActive && (
                <>
                  <div className="absolute inset-0 rounded-full bg-primary/30 animate-pulse-ring" />
                  <div className="absolute inset-0 rounded-full bg-primary/20 animate-pulse-ring" style={{ animationDelay: "0.5s" }} />
                </>
              )}
              <div className="relative w-32 h-32 rounded-full bg-gradient-to-br from-secondary to-card flex items-center justify-center border-4 border-border/50">
                <UserCircle2 className="w-20 h-20 text-muted-foreground" strokeWidth={1.5} />
              </div>
            </div>
            <h2 className="text-3xl font-light tracking-wide">Unknown</h2>
            <p className="text-base text-muted-foreground mt-1 font-mono">{RANDOM_NUMBER}</p>
            <p className="text-xs text-muted-foreground mt-1">Mobile · India</p>
          </div>

          <div className="w-full">
            <div className="flex items-center justify-around mb-8">
              <button className="flex flex-col items-center gap-1.5 opacity-60">
                <div className="w-12 h-12 rounded-full glass flex items-center justify-center"><MessageSquare className="w-5 h-5" /></div>
                <span className="text-[10px]">Message</span>
              </button>
              <button className="flex flex-col items-center gap-1.5 opacity-60">
                <div className="w-12 h-12 rounded-full glass flex items-center justify-center"><Video className="w-5 h-5" /></div>
                <span className="text-[10px]">Video</span>
              </button>
            </div>

            <div className="flex items-center justify-between px-4">
              <button onClick={reject} disabled={!callActive}
                className="relative flex flex-col items-center gap-2 active:scale-95 transition-transform disabled:opacity-50">
                <div className="w-16 h-16 rounded-full bg-gradient-danger flex items-center justify-center shadow-danger">
                  <PhoneOff className="w-7 h-7 text-white" />
                </div>
                <span className="text-xs">Decline</span>
              </button>
              <button disabled className="flex flex-col items-center gap-2 opacity-60">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center">
                  <Phone className="w-7 h-7 text-white" />
                </div>
                <span className="text-xs">Accept</span>
              </button>
            </div>

            {rejectCount > 0 && (
              <div className="mt-6 text-center text-[11px] text-warning animate-slide-up">
                ⚠ Rejection #{rejectCount} logged by PinGuard AI
              </div>
            )}
          </div>
        </div>
      </div>
    </PhoneFrame>
  );
}
