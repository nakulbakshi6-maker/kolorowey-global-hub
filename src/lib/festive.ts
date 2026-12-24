import { useEffect, useState } from "react";

// Diwali ran through 30 November 2026 (IST). The Christmas & New Year window runs 1 December 2026 – 2 January 2027 (IST).
export const DIWALI_END = new Date("2026-11-30T23:59:59+05:30");
export const CHRISTMAS_START = new Date("2026-12-01T00:00:00+05:30");
export const CHRISTMAS_END = new Date("2027-01-02T23:59:59+05:30");

export type FestiveTheme = "diwali" | "christmas";

export const getFestiveTheme = (now: Date = new Date()): FestiveTheme | null => {
  const t = now.getTime();
  if (t <= DIWALI_END.getTime()) return "diwali";
  if (t >= CHRISTMAS_START.getTime() && t <= CHRISTMAS_END.getTime()) return "christmas";
  return null;
};

export const isFestiveSeasonActive = (now: Date = new Date()) => getFestiveTheme(now) !== null;

const KEY = "kolorowey-festive-mode";
const SEEN_KEY = "kolorowey-festive-popup-seen";
const EVT = "festive-change";

export const getFestiveOn = () =>
  isFestiveSeasonActive() && typeof window !== "undefined" && localStorage.getItem(KEY) === "on";

export const setFestiveOn = (on: boolean) => {
  localStorage.setItem(KEY, on ? "on" : "off");
  localStorage.setItem(SEEN_KEY, "1");
  window.dispatchEvent(new Event(EVT));
};

export const hasSeenFestivePopup = () => localStorage.getItem(SEEN_KEY) === "1";
export const markFestivePopupSeen = () => localStorage.setItem(SEEN_KEY, "1");

export const useFestive = () => {
  const [on, setOn] = useState(getFestiveOn);
  const theme = getFestiveTheme();
  useEffect(() => {
    const sync = () => setOn(getFestiveOn());
    window.addEventListener(EVT, sync);
    return () => window.removeEventListener(EVT, sync);
  }, []);
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("festive", on);
    root.classList.toggle("diwali", on && theme === "diwali");
    root.classList.toggle("christmas", on && theme === "christmas");
    return () => {
      root.classList.remove("festive", "diwali", "christmas");
    };
  }, [on, theme]);
  return { on, season: isFestiveSeasonActive(), theme, toggle: () => setFestiveOn(!on) };
};
