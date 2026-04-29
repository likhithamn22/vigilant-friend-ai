import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "@/context/AppContext";
import { PhoneFrame } from "@/components/PhoneFrame";
import { StatusBar } from "@/components/StatusBar";
import { Button } from "@/components/ui/button";
import { KeyRound, Delete } from "lucide-react";
import { toast } from "sonner";

export default function SetupPin() {
  const nav = useNavigate();
  const { setPin } = useApp();
  const [step, setStep] = useState<"create" | "confirm">("create");
  const [pin1, setPin1] = useState("");
  const [pin2, setPin2] = useState("");

  const current = step === "create" ? pin1 : pin2;
  const setCurrent = step === "create" ? setPin1 : setPin2;

  const press = (d: string) => {
    if (current.length < 6) setCurrent(current + d);
  };
  const back = () => setCurrent(current.slice(0, -1));

  const next = () => {
    if (pin1.length < 4) return toast.error("PIN must be 4-6 digits");
    if (step === "create") { setStep("confirm"); return; }
    if (pin1 !== pin2) { toast.error("PINs do not match"); setPin2(""); return; }
    setPin(pin1);
    toast.success("PIN secured");
    nav("/contacts");
  };

  return (
    <PhoneFrame>
      <StatusBar />
      <div className="px-6 pt-6 pb-6 h-[calc(100%-32px)] flex flex-col bg-hero">
        <div className="text-center mb-6 animate-slide-up">
          <div className="inline-flex w-16 h-16 rounded-2xl bg-gradient-primary items-center justify-center shadow-glow mb-3">
            <KeyRound className="w-8 h-8 text-primary-foreground" />
          </div>
          <h2 className="text-2xl font-bold">{step === "create" ? "Create Security PIN" : "Confirm PIN"}</h2>
          <p className="text-xs text-muted-foreground mt-1">
            {step === "create" ? "Set 4-6 digits to lock your device" : "Re-enter to confirm"}
          </p>
        </div>

        <div className="flex justify-center gap-3 mb-8">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className={`w-3.5 h-3.5 rounded-full transition-all ${
              i < current.length ? "bg-primary shadow-glow scale-110" : "bg-muted border border-border"
            }`} />
          ))}
        </div>

        <div className="grid grid-cols-3 gap-3 max-w-xs mx-auto w-full">
          {[1,2,3,4,5,6,7,8,9].map(n => (
            <button key={n} onClick={() => press(String(n))}
              className="h-14 rounded-2xl glass text-2xl font-light hover:bg-secondary active:scale-95 transition-all">
              {n}
            </button>
          ))}
          <button onClick={() => current.length >= 4 && next()}
            className="h-14 rounded-2xl text-xs font-semibold text-primary hover:bg-secondary/50 active:scale-95 transition-all uppercase tracking-wider">
            {current.length >= 4 ? "OK" : ""}
          </button>
          <button onClick={() => press("0")}
            className="h-14 rounded-2xl glass text-2xl font-light hover:bg-secondary active:scale-95 transition-all">0</button>
          <button onClick={back}
            className="h-14 rounded-2xl flex items-center justify-center hover:bg-secondary/50 active:scale-95 transition-all">
            <Delete className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>

        <Button onClick={next} disabled={current.length < 4}
          className="mt-auto w-full h-12 rounded-xl bg-gradient-primary text-primary-foreground font-semibold shadow-glow disabled:opacity-30">
          {step === "create" ? "Continue" : "Confirm PIN"}
        </Button>
      </div>
    </PhoneFrame>
  );
}
