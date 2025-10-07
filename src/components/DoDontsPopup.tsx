"use client";
import { useEffect, useState } from "react";

interface StartInterviewOverlayProps {
  onStart: () => void;
}

export default function StartInterviewOverlay({ onStart }: StartInterviewOverlayProps) {
  const [timeLeft, setTimeLeft] = useState(60);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          handleStart();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleStart = () => {
    setVisible(false);           // start fade-out
    setTimeout(() => onStart(), 300); // wait for fade-out to finish
  };

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        backdropFilter: "blur(6px)",
        backgroundColor: "rgba(0,0,0,0.5)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 9999,
        padding: "20px",
        opacity: visible ? 1 : 0,
        transition: "opacity 0.3s ease-in-out",
      }}
    >
      <div
        style={{
          backgroundColor: "white",
          color: "#1e3a8a",
          padding: "30px",
          borderRadius: "12px",
          maxWidth: "500px",
          width: "100%",
          textAlign: "center",
          boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
          transform: visible ? "translateY(0)" : "translateY(-20px)",
          transition: "transform 0.3s ease-in-out",
        }}
      >
        <h2 style={{ fontSize: "1.8rem", marginBottom: "20px" }}>Do’s & Don’ts</h2>
        <ul style={{ textAlign: "left", marginBottom: "20px", paddingLeft: "20px" }}>
          <li>Sit in a quiet, well-lit room</li>
          <li>Keep your webcam and microphone on</li>
          <li>Have your resume and ID ready</li>
          <li>Be honest and attentive</li>
          <li>Don’t get distracted or use phones</li>
        </ul>
        <p style={{ fontWeight: "bold", marginBottom: "20px" }}>Time Remaining: {timeLeft}s</p>
        <div style={{ display: "flex", justifyContent: "space-around" }}>
          {/* <button
            onClick={handleStart}
            style={{
              padding: "10px 20px",
              backgroundColor: "#1e3a8a",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer"
            }}
          >
            Skip
          </button> */}
          <button
            onClick={handleStart}
            style={{
              padding: "10px 20px",
              backgroundColor: "#1e3a8a",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer"
            }}
          >
            Start Now
          </button>
        </div>
      </div>
    </div>
  );
}
