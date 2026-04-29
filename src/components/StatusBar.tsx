import { useEffect, useState } from "react";
import { Signal, Wifi, BatteryFull } from "lucide-react";

export const StatusBar = ({ dark = false }: { dark?: boolean }) => {
  const [time, setTime] = useState("");
  useEffect(() => {
    const upd = () => setTime(new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false }));
    upd();
    const i = setInterval(upd, 30000);
    return () => clearInterval(i);
  }, []);
  const color = dark ? "text-black" : "text-foreground";
  return (
    <div className={`relative z-40 flex items-center justify-between px-6 pt-3 pb-1 text-xs font-semibold ${color}`}>
      <span>{time || "9:41"}</span>
      <div className="w-32" />
      <div className="flex items-center gap-1.5">
        <Signal className="w-3.5 h-3.5" />
        <Wifi className="w-3.5 h-3.5" />
        <BatteryFull className="w-4 h-4" />
      </div>
    </div>
  );
};
