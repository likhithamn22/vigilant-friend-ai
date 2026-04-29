import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "@/context/AppContext";
import { PhoneFrame } from "@/components/PhoneFrame";
import { StatusBar } from "@/components/StatusBar";
import { Button } from "@/components/ui/button";
import { KeyRound, Delete, ShieldCheck, ArrowLeft } from "lucide-react";
import { toast } from "sonner";

type Step = "verify" | "create" | "confirm";

export default function SetupPin() {
  const nav = useNavigate();
  const { pin, setPin } = useApp();
  const isChanging = Boolean(pin);
  const [step, setStep] = useState<Step>(isChanging ? "verify" : "create");
  const [verifyPin, setVerifyPin] = useState("");
  const [pin1, setPin1] = useState("");
  const [pin2, setPin2] = useState("");
  const [shake, setShake] = useState(false);
  const [attempts, setAttempts] = useState(0);

  const current =
    step === "verify" ? verifyPin : step === "create" ? pin1 : pin2;
  const setCurrent =
    step === "verify" ? setVerifyPin : step === "create" ? setPin1 : setPin2;

  const maxLen = step === "verify" ? pin.length || 6 : 6;

  const press = (d: string) => {
    if (current.length >= maxLen) return;
    const nextVal = current + d;
    setCurrent(nextVal);
    if (step === "verify" && nextVal.length === pin.length) {
      setTimeout(() => verifyCheck(nextVal), 150);
    }
  };
  const back = () => setCurrent(current.slice(0, -1));

  const verifyCheck = (val: string) => {
    if (val === pin) {
      toast.success("Verified — set your new PIN");
      setVerifyPin("");
      setStep("create");
    } else {
      const left = 2 - attempts;
      setShake(true);
      setVerifyPin("");
      setAttempts(a => a + 1);
      setTimeout(() => setShake(false), 500);
      if (left <= 0) {
        toast.error("Too many attempts");
        nav("/profile");
      } else {
        toast.error(`Incorrect PIN · ${left} attempt${left === 1 ? "" : "s"} left`);
      }
    }
  };

  const next = () => {
    if (step === "verify") {
      if (verifyPin.length < (pin.length || 4)) return toast.error("Enter your current PIN");
      verifyCheck(verifyPin);
      return;
    }
    if (step === "create") {
      if (pin1.length < 4) return toast.error("PIN must be 4-6 digits");
      if (isChanging && pin1 === pin) {
        toast.error("New PIN must be different");
        setPin1("");
        return;
      }
      setStep("confirm");
      return;
    }
    if (pin1 !== pin2) {
      toast.error("PINs do not match");
      setPin2("");
      return;
    }
    setPin(pin1);
    toast.success(isChanging ? "PIN updated successfully" : "PIN secured");
    nav(isChanging ? "/profile" : "/contacts");
  };

  const titles: Record<Step, { h: string; sub: string; cta: string }> = {
    verify: { h: "Enter Current PIN", sub: "Verify it's you to change PIN", cta: "Verify" },
    create: { h: isChanging ? "Set New PIN" : "Create Security PIN", sub: "Choose 4-6 digits", cta: "Continue" },
    confirm: { h: "Confirm New PIN", sub: "Re-enter to confirm", cta: "Save PIN" },
  };
  const t = titles[step];

  return (
    <PhoneFrame>
      <StatusBar />
      <div className={`px-6 pt-6 pb-6 h-[calc(100%-32px)] flex flex-col bg-hero ${shake ? "animate-shake" : ""}`}>
        {isChanging && (
          <button onClick={() => nav("/profile")} className="self-start w-9 h-9 rounded-full glass flex items-center justify-center mb-2">
            <ArrowLeft className="w-4 h-4" />
          </button>
        )}
        <div className="text-center mb-6 animate-slide-up">
          <div className={`inline-flex w-16 h-16 rounded-2xl items-center justify-center mb-3 ${
            step === "verify" ? "bg-gradient-to-br from-warning to-destructive shadow-danger" : "bg-gradient-primary shadow-glow"
          }`}>
            {step === "verify" ? <ShieldCheck className="w-8 h-8 text-white" /> : <KeyRound className="w-8 h-8 text-primary-foreground" />}
          </div>
          <h2 className="text-2xl font-bold">{t.h}</h2>
          <p className="text-xs text-muted-foreground mt-1">{t.sub}</p>
          {step !== "verify" && isChanging && (
            <div className="mt-2 inline-flex gap-1.5 items-center">
              {(["verify","create","confirm"] as Step[]).map(s => (
                <span key={s} className={`h-1 rounded-full transition-all ${
                  s === step ? "w-6 bg-primary" : "w-3 bg-muted"
                }`} />
              ))}
            </div>
          )}
        </div>

        <div className="flex justify-center gap-3 mb-8">
          {Array.from({ length: maxLen }).map((_, i) => (
            <div key={i} className={`w-3.5 h-3.5 rounded-full transition-all ${
              i < current.length
                ? (step === "verify" ? "bg-warning shadow-danger scale-110" : "bg-primary shadow-glow scale-110")
                : "bg-muted border border-border"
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
          {t.cta}
        </Button>
      </div>
    </PhoneFrame>
  );
}
