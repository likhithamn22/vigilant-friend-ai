import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useApp } from "@/context/AppContext";
import { PhoneFrame } from "@/components/PhoneFrame";
import { StatusBar } from "@/components/StatusBar";
import { ShieldAlert, Delete, Fingerprint } from "lucide-react";

export default function PinChallenge() {
  const nav = useNavigate();
  const [params] = useSearchParams();
  const { pin, addAlert } = useApp();
  const [entered, setEntered] = useState("");
  const [shake, setShake] = useState(false);
  const from = params.get("from") || "call";

  const press = (d: string) => {
    if (entered.length >= pin.length) return;
    const next = entered + d;
    setEntered(next);
    if (next.length === pin.length) {
      setTimeout(() => check(next), 200);
    }
  };
  const back = () => setEntered(entered.slice(0, -1));

  const check = (val: string) => {
    if (val === pin) {
      nav("/dashboard");
    } else {
      setShake(true);
      addAlert({
        id: crypto.randomUUID(),
        type: from === "power" ? "Power-off attempt blocked" : "Unauthorized PIN entry",
        lat: 12.3051, lng: 76.6394,
        time: Date.now(),
      });
      setTimeout(() => nav("/tracking"), 700);
    }
  };

  return (
    <PhoneFrame>
      <StatusBar />
      <div className={`h-[calc(100%-32px)] flex flex-col bg-hero px-6 pt-6 pb-6 ${shake ? "animate-shake" : ""}`}>
        <div className="text-center mb-4 animate-slide-up">
          <div className="inline-flex w-16 h-16 rounded-2xl bg-gradient-danger items-center justify-center shadow-danger mb-3">
            <ShieldAlert className="w-8 h-8 text-white" />
          </div>
          <p className="text-[10px] uppercase tracking-[0.3em] text-warning font-semibold">Security Check</p>
          <h2 className="text-xl font-bold mt-1">Verify it's you</h2>
          <p className="text-[11px] text-muted-foreground mt-1">
            {from === "power" ? "Confirm PIN to power off" : "Suspicious activity — enter your PIN"}
          </p>
        </div>

        <div className="flex justify-center gap-2.5 mb-6">
          {Array.from({ length: pin.length || 6 }).map((_, i) => (
            <div key={i} className={`w-3 h-3 rounded-full transition-all ${
              i < entered.length ? "bg-destructive shadow-danger scale-110" : "bg-muted border border-border"
            }`} />
          ))}
        </div>

        <div className="grid grid-cols-3 gap-2.5 max-w-xs mx-auto w-full">
          {[1,2,3,4,5,6,7,8,9].map(n => (
            <button key={n} onClick={() => press(String(n))}
              className="h-14 rounded-2xl glass text-2xl font-light hover:bg-secondary active:scale-95 transition-all">
              {n}
            </button>
          ))}
          <button className="h-14 rounded-2xl flex items-center justify-center hover:bg-secondary/50 active:scale-95">
            <Fingerprint className="w-6 h-6 text-muted-foreground" />
          </button>
          <button onClick={() => press("0")}
            className="h-14 rounded-2xl glass text-2xl font-light hover:bg-secondary active:scale-95 transition-all">0</button>
          <button onClick={back}
            className="h-14 rounded-2xl flex items-center justify-center hover:bg-secondary/50 active:scale-95">
            <Delete className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>

        <p className="text-[10px] text-center text-muted-foreground mt-auto pt-4">
          🔒 PinGuard AI is monitoring this session
        </p>
      </div>
    </PhoneFrame>
  );
}
