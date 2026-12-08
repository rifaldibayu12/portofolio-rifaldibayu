"use client";
import { useEffect, useState } from "react";

const words = ["Laravel", "Figma", "React"];

export default function Typing() {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => setTick((t) => t + 1), 130);
    return () => clearInterval(timer);
  }, []);
  const word = words[Math.floor(tick / 16) % words.length];
  return <strong>{word.slice(0, tick % 16)}|</strong>;
}
