import { createContext, useContext, useState, ReactNode } from "react";

export interface Contact { name: string; phone: string; }
export interface Alert { id: string; type: string; lat: number; lng: number; time: number; }

interface AppState {
  name: string; phone: string; pin: string; contacts: Contact[]; alerts: Alert[];
  setUser: (n: string, p: string) => void;
  setPin: (p: string) => void;
  setContacts: (c: Contact[]) => void;
  addAlert: (a: Alert) => void;
  reset: () => void;
}

const Ctx = createContext<AppState | null>(null);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [pin, setPinState] = useState("");
  const [contacts, setContactsState] = useState<Contact[]>([]);
  const [alerts, setAlerts] = useState<Alert[]>([]);

  return (
    <Ctx.Provider value={{
      name, phone, pin, contacts, alerts,
      setUser: (n, p) => { setName(n); setPhone(p); },
      setPin: setPinState,
      setContacts: setContactsState,
      addAlert: (a) => setAlerts(prev => [a, ...prev]),
      reset: () => { setName(""); setPhone(""); setPinState(""); setContactsState([]); setAlerts([]); },
    }}>{children}</Ctx.Provider>
  );
};

export const useApp = () => {
  const v = useContext(Ctx);
  if (!v) throw new Error("useApp must be inside AppProvider");
  return v;
};
