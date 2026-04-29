import { ReactNode } from "react";

export const PhoneFrame = ({ children }: { children: ReactNode }) => (
  <div className="min-h-screen bg-hero flex items-center justify-center p-4 md:p-8">
    <div className="relative w-full max-w-[400px] aspect-[9/19.5] md:aspect-[9/19.5] rounded-[3rem] bg-[hsl(230_40%_4%)] p-3 shadow-elegant border border-border/50">
      {/* notch */}
      <div className="absolute top-3 left-1/2 -translate-x-1/2 w-32 h-7 bg-black rounded-b-3xl z-50 flex items-center justify-center gap-2">
        <div className="w-2 h-2 rounded-full bg-[hsl(232_30%_20%)]" />
        <div className="w-12 h-3 rounded-full bg-black" />
      </div>
      <div className="relative w-full h-full overflow-hidden rounded-[2.5rem] bg-background">
        {children}
      </div>
    </div>
  </div>
);
