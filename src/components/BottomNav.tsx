import { useNavigate, useLocation } from "react-router-dom";
import { Home, Bell, User } from "lucide-react";
import { useApp } from "@/context/AppContext";

export const BottomNav = () => {
  const nav = useNavigate();
  const { pathname } = useLocation();
  const { alerts } = useApp();

  const items = [
    { path: "/dashboard", icon: Home, label: "Home" },
    { path: "/notifications", icon: Bell, label: "Alerts", badge: alerts.length },
    { path: "/profile", icon: User, label: "Profile" },
  ];

  return (
    <div className="absolute bottom-0 left-0 right-0 z-40 px-3 pb-3">
      <div className="glass rounded-2xl flex items-center justify-around py-2 shadow-elegant">
        {items.map(it => {
          const active = pathname === it.path;
          return (
            <button key={it.path} onClick={() => nav(it.path)}
              className="relative flex flex-col items-center gap-0.5 px-5 py-1.5 transition-all">
              <div className={`relative ${active ? "text-primary" : "text-muted-foreground"}`}>
                <it.icon className="w-5 h-5" strokeWidth={active ? 2.5 : 2} />
                {it.badge ? (
                  <span className="absolute -top-1.5 -right-2 min-w-[16px] h-4 px-1 rounded-full bg-destructive text-white text-[9px] font-bold flex items-center justify-center">
                    {it.badge}
                  </span>
                ) : null}
              </div>
              <span className={`text-[9px] font-semibold ${active ? "text-primary" : "text-muted-foreground"}`}>{it.label}</span>
              {active && <span className="absolute -bottom-0.5 w-1 h-1 rounded-full bg-primary" />}
            </button>
          );
        })}
      </div>
    </div>
  );
};
