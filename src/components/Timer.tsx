"use client";
import { useState, useEffect } from "react";

export default function Timer({ seconds, onComplete }: { seconds: number, onComplete: () => void }) {
  const [time, setTime] = useState(seconds);

  useEffect(() => {
    if (time === 0) {
      onComplete();
      return;
    }
    const interval = setInterval(() => setTime(t => t - 1), 1000);
    return () => clearInterval(interval);
  }, [time]);

  return <p className="timer">Time Remaining: {time}s</p>;
}
