import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AppProvider } from "@/context/AppContext";
import Splash from "./pages/Splash";
import Register from "./pages/Register";
import SetupPin from "./pages/SetupPin";
import Contacts from "./pages/Contacts";
import Dashboard from "./pages/Dashboard";
import IncomingCall from "./pages/IncomingCall";
import PinChallenge from "./pages/PinChallenge";
import Tracking from "./pages/Tracking";
import PowerOff from "./pages/PowerOff";
import Profile from "./pages/Profile";
import Notifications from "./pages/Notifications";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <AppProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Splash />} />
            <Route path="/register" element={<Register />} />
            <Route path="/setup-pin" element={<SetupPin />} />
            <Route path="/contacts" element={<Contacts />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/incoming-call" element={<IncomingCall />} />
            <Route path="/pin-challenge" element={<PinChallenge />} />
            <Route path="/tracking" element={<Tracking />} />
            <Route path="/power-off" element={<PowerOff />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </AppProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
