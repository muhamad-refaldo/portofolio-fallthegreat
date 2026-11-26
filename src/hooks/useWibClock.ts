"use client";

import { useEffect, useState } from "react";

export function useWibClock(): string {
  const [time, setTime] = useState("--:-- WIB");

  useEffect(() => {
    const tick = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Jakarta",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date());
        setTime(`${formatted} WIB`);
      } catch {
        setTime("WIB");
      }
    };
    tick();
    const id = window.setInterval(tick, 10_000);
    return () => window.clearInterval(id);
  }, []);

  return time;
}
