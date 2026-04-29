import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "@/context/AppContext";
import { PhoneFrame } from "@/components/PhoneFrame";
import { StatusBar } from "@/components/StatusBar";
import { ArrowLeft, MapPin, Navigation, Layers, Search, Crosshair, MessageSquareText, CheckCircle2, Radio } from "lucide-react";

const LAT = 12.3051;
const LNG = 76.6394;

export default function Tracking() {
  const nav = useNavigate();
  const { contacts } = useApp();
  const [smsSent, setSmsSent] = useState<string[]>([]);
  const [showSheet, setShowSheet] = useState(false);

  useEffect(() => {
    contacts.forEach((c, i) => {
      setTimeout(() => setSmsSent(prev => [...prev, c.phone]), 500 + i * 600);
    });
    setTimeout(() => setShowSheet(true), 400);
  }, [contacts]);

  return (
    <PhoneFrame>
      <StatusBar dark />
      <div className="relative h-[calc(100%-32px)] overflow-hidden bg-[#e8eef3]">
        {/* Google Maps embed */}
        <iframe
          title="Live tracking"
          className="absolute inset-0 w-full h-full border-0"
          loading="lazy"
          allowFullScreen
          src={`https://www.google.com/maps?q=${LAT},${LNG}&z=18&output=embed`}
        />

        {/* Centered custom marker overlay (perfect pin) */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[calc(50%+96px)] z-20">
          <div className="relative flex flex-col items-center">
            {/* ripple rings */}
            <div className="absolute top-2 w-16 h-16 rounded-full bg-red-500/30 animate-ripple" />
            <div className="absolute top-2 w-16 h-16 rounded-full bg-red-500/30 animate-ripple" style={{ animationDelay: "0.8s" }} />
            {/* pin */}
            <div className="relative">
              <div className="w-12 h-12 rounded-full bg-gradient-danger flex items-center justify-center shadow-danger border-[3px] border-white">
                <MapPin className="w-6 h-6 text-white fill-white/30" strokeWidth={2.5} />
              </div>
              <div className="mx-auto -mt-1 w-0 h-0 border-l-[8px] border-r-[8px] border-t-[12px] border-l-transparent border-r-transparent border-t-red-600 drop-shadow" />
            </div>
            {/* label */}
            <div className="mt-1 px-2.5 py-1 rounded-full bg-white shadow-lg">
              <p className="text-[10px] font-bold text-[#202124] whitespace-nowrap">📍 Stolen Device</p>
            </div>
          </div>
        </div>

        {/* Top search bar overlay (Google Maps style) */}
        <div className="absolute top-2 left-3 right-3 z-30">
          <div className="bg-white rounded-full shadow-lg flex items-center px-3 h-11 gap-2">
            <button onClick={() => nav("/dashboard")} className="text-[#5f6368]">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <Search className="w-4 h-4 text-[#5f6368]" />
            <div className="flex-1 min-w-0">
              <p className="text-[13px] text-[#202124] font-medium truncate">Tracking stolen device</p>
              <p className="text-[10px] text-[#5f6368] truncate">Gokulam 3rd Stage, Mysuru</p>
            </div>
            <div className="w-7 h-7 rounded-full bg-gradient-danger flex items-center justify-center">
              <Radio className="w-3.5 h-3.5 text-white animate-pulse-dot" />
            </div>
          </div>
        </div>

        {/* Live indicator */}
        <div className="absolute top-16 left-3 z-30 bg-white rounded-full shadow-md px-2.5 py-1 flex items-center gap-1.5">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75 animate-ping" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500" />
          </span>
          <span className="text-[10px] font-bold text-[#202124] uppercase tracking-wider">Live</span>
        </div>

        {/* Right side floating buttons (Maps style) */}
        <div className="absolute right-3 top-16 z-30 flex flex-col gap-2">
          <button className="w-9 h-9 rounded-full bg-white shadow-md flex items-center justify-center text-[#5f6368]">
            <Layers className="w-4 h-4" />
          </button>
          <button className="w-9 h-9 rounded-full bg-white shadow-md flex items-center justify-center text-[#1a73e8]">
            <Crosshair className="w-4 h-4" />
          </button>
        </div>

        {/* Bottom navigate FAB */}
        <button className="absolute bottom-44 right-3 z-30 h-12 px-4 rounded-full bg-[#1a73e8] shadow-lg flex items-center gap-2 text-white">
          <Navigation className="w-4 h-4 fill-white" />
          <span className="text-sm font-semibold">Directions</span>
        </button>

        {/* Bottom info sheet */}
        <div className={`absolute left-0 right-0 bottom-0 z-30 bg-white rounded-t-3xl shadow-2xl transition-transform duration-500 ${showSheet ? "translate-y-0" : "translate-y-full"}`}>
          <div className="w-10 h-1 bg-gray-300 rounded-full mx-auto mt-2 mb-2" />
          <div className="px-4 pb-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-danger flex items-center justify-center flex-shrink-0">
                <MapPin className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-[15px] font-semibold text-[#202124]">Device location</h3>
                <p className="text-[11px] text-[#5f6368]">Gokulam 3rd Stage · Mysuru, Karnataka</p>
                <p className="text-[10px] text-[#5f6368] font-mono mt-0.5">{LAT}°N, {LNG}°E · ±5m</p>
              </div>
            </div>

            <div className="mt-3 grid grid-cols-3 gap-2">
              <div className="bg-[#f1f3f4] rounded-xl p-2 text-center">
                <p className="text-[9px] uppercase text-[#5f6368] font-semibold">Speed</p>
                <p className="text-sm font-bold text-[#202124]">12 km/h</p>
              </div>
              <div className="bg-[#f1f3f4] rounded-xl p-2 text-center">
                <p className="text-[9px] uppercase text-[#5f6368] font-semibold">Battery</p>
                <p className="text-sm font-bold text-[#202124]">62%</p>
              </div>
              <div className="bg-[#f1f3f4] rounded-xl p-2 text-center">
                <p className="text-[9px] uppercase text-[#5f6368] font-semibold">Signal</p>
                <p className="text-sm font-bold text-emerald-600">Strong</p>
              </div>
            </div>

            <div className="mt-3 bg-red-50 border border-red-200 rounded-xl p-2.5">
              <p className="text-[10px] font-bold uppercase tracking-wider text-red-600 flex items-center gap-1">
                <MessageSquareText className="w-3 h-3" /> SMS Alerts Dispatched
              </p>
              <div className="mt-1.5 space-y-1">
                {contacts.map(c => (
                  <div key={c.phone} className="flex items-center gap-2 text-[11px]">
                    {smsSent.includes(c.phone) ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                    ) : (
                      <div className="w-3.5 h-3.5 rounded-full border-2 border-gray-300 border-t-red-500 animate-spin flex-shrink-0" />
                    )}
                    <span className="text-[#202124] font-medium">{c.name}</span>
                    <span className="text-[#5f6368] font-mono">+91 {c.phone}</span>
                  </div>
                ))}
              </div>
              <p className="mt-1.5 text-[9px] text-[#5f6368] italic">
                "🚨 Theft detected! Track: maps.google.com/?q={LAT},{LNG}"
              </p>
            </div>

            <button onClick={() => nav("/dashboard")}
              className="mt-3 w-full h-10 rounded-full bg-[#202124] text-white text-sm font-semibold">
              Return to PinGuard
            </button>
          </div>
        </div>
      </div>
    </PhoneFrame>
  );
}
