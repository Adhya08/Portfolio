"use client";

import * as React from "react";

interface LampContextType {
  lampOn: boolean;
  toggleLamp: () => void;
  setLampOn: (state: boolean) => void;
}

const LampContext = React.createContext<LampContextType>({
  lampOn: false,
  toggleLamp: () => {},
  setLampOn: () => {},
});

export function LampProvider({ children }: { children: React.ReactNode }) {
  const [lampOn, setLampOn] = React.useState<boolean>(false);

  React.useEffect(() => {
    try {
      const stored = localStorage.getItem("portfolio_lamp_state");
      if (stored !== null) {
        setLampOn(stored === "true");
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const toggleLamp = React.useCallback(() => {
    setLampOn((prev) => {
      const next = !prev;
      try {
        localStorage.setItem("portfolio_lamp_state", String(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  return (
    <LampContext.Provider value={{ lampOn, toggleLamp, setLampOn }}>
      {children}
      {/* Ambient champagne & wine desk lamp overlay */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 z-30 transition-opacity duration-700 ease-out ${
          lampOn ? "opacity-100" : "opacity-0"
        }`}
        style={{
          background:
            "radial-gradient(circle at 88% 0%, rgba(212, 181, 122, 0.20) 0%, rgba(122, 46, 77, 0.12) 38%, rgba(14, 11, 16, 0) 75%)",
          mixBlendMode: "screen",
        }}
      />
    </LampContext.Provider>
  );
}

export function useLamp() {
  return React.useContext(LampContext);
}
