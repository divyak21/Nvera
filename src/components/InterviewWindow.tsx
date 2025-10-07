"use client";
import { useEffect, useRef, useState } from "react";
import ChatPanel from "./ChatPanel";
import { useRouter } from "next/navigation";

interface InterviewWindowProps {
  started: boolean;
}

export default function InterviewWindow({ started }: InterviewWindowProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [chatWidth, setChatWidth] = useState(350);
  const [isDragging, setIsDragging] = useState(false);
  const [collapsed, setCollapsed] = useState(true); // collapsed by default
  const [warning, setWarning] = useState(false);
  const [tabSwitchCount, setTabSwitchCount] = useState(0);
  const [tabSwitchLog, setTabSwitchLog] = useState<{ time: string }[]>([]);
  const router = useRouter();

  // Initialize camera
  useEffect(() => {
    async function initCamera() {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        if (videoRef.current) videoRef.current.srcObject = stream;
      } catch (err) {
        console.error("Error accessing webcam:", err);
      }
    }
    initCamera();
  }, []);

  // Detect tab switch / window blur
  useEffect(() => {
    if (!started) return;

    const handleVisibilityChange = () => {
      if (document.hidden) {
        const timestamp = new Date().toLocaleString();
        setWarning(true);
        setTabSwitchCount((prev) => prev + 1);

        // Log tab switch
        setTabSwitchLog((prev) => {
          const updatedLog = [...prev, { time: timestamp }];
          localStorage.setItem("NVERA_tab_switch_log", JSON.stringify(updatedLog));
          return updatedLog;
        });

        // End interview after 3 switches
        if (tabSwitchCount + 1 >= 3) {
          alert("Interview ended due to multiple tab switches.");
          router.push("/interview/thankyou");
        }
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [started, tabSwitchCount, router]);

  // Hide warning after 3 seconds
  useEffect(() => {
    if (warning) {
      const timer = setTimeout(() => setWarning(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [warning]);

  // Drag logic for chat panel
  const startDrag = () => setIsDragging(true);
  const stopDrag = () => setIsDragging(false);
  const onDrag = (e: MouseEvent) => {
    if (!isDragging) return;
    const newWidth = window.innerWidth - e.clientX;
    if (newWidth >= 200 && newWidth <= 600) setChatWidth(newWidth);
  };

  useEffect(() => {
    window.addEventListener("mousemove", onDrag);
    window.addEventListener("mouseup", stopDrag);
    return () => {
      window.removeEventListener("mousemove", onDrag);
      window.removeEventListener("mouseup", stopDrag);
    };
  }, [isDragging]);

  return (
    <div
      style={{
        display: "flex",
        width: "100vw",
        height: "100vh",
        backgroundColor: "#111827",
        color: "white",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Candidate + NVERA Section */}
      <div
        style={{
          flex: 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: "30px",
          flexWrap: "wrap",
          transition: "margin-right 0.2s ease",
          marginRight: collapsed ? 0 : chatWidth,
        }}
      >
        {/* Candidate */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <h3 style={{ marginBottom: "10px" }}>Candidate</h3>
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            style={{
              width: "650px",
              height: "600px",
              borderRadius: "24px",
              backgroundColor: "#111827",
              objectFit: "cover",
            }}
          />
        </div>

        {/* AI Interviewer */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", position: "relative" }}>
          <h3 style={{ marginBottom: "10px" }}>NVERA (AI Interviewer)</h3>
          <img
            src="/ai_interviewer.gif"
            alt="AI Interviewer"
            className={started ? "pulse-animation" : ""}
            style={{
              width: "650px",
              height: "600px",
              borderRadius: "24px",
              objectFit: "cover",
              backgroundColor: "#111827",
              transition: "transform 0.3s ease",
            }}
          />
          {started && (
            <div
              style={{
                position: "absolute",
                bottom: "-30px",
                left: "50%",
                transform: "translateX(-50%)",
                backgroundColor: "rgba(17, 36, 87, 0.8)",
                color: "white",
                padding: "6px 14px",
                borderRadius: "14px",
                fontSize: "0.9rem",
                fontWeight: "500",
                animation: "fadeIn 1s ease-in-out",
              }}
            >
              NVERA is thinking...
            </div>
          )}
        </div>
      </div>

      {/* Chat Panel */}
      {!collapsed && (
        <aside
          style={{
            width: chatWidth,
            height: "100vh",
            position: "fixed",
            right: 0,
            top: 0,
            backgroundColor: "#111827",
            padding: "20px",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            transition: "width 0.2s ease",
            zIndex: 10,
          }}
        >
          <ChatPanel />
        </aside>
      )}

      {/* Resize Handle */}
      {!collapsed && (
        <div
          onMouseDown={startDrag}
          style={{
            position: "fixed",
            top: 0,
            right: chatWidth,
            width: "6px",
            height: "100vh",
            cursor: "ew-resize",
            zIndex: 11,
            backgroundColor: "transparent",
          }}
        />
      )}

      {/* Collapse / Expand Button */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        style={{
          position: "fixed",
          top: "20px",
          right: collapsed ? 0 : chatWidth + 10,
          zIndex: 20,
          padding: "6px 12px",
          borderRadius: "8px",
          border: "none",
          backgroundColor: "#1cc972",
          color: "#fff",
          cursor: "pointer",
          fontWeight: "bold",
        }}
      >
        {collapsed ? ">" : "<"}
      </button>

      {/* ⚠️ Warning Overlay */}
      {warning && (
        <div
          style={{
            position: "fixed",
            top: "20px",
            left: "50%",
            transform: "translateX(-50%)",
            backgroundColor: "rgba(165, 53, 25, 0.9)",
            padding: "12px 24px",
            borderRadius: "10px",
            color: "white",
            fontWeight: "bold",
            fontSize: "1rem",
            zIndex: 100,
          }}
        >
          Please do not switch tabs during the interview!
        </div>
      )}

      {/* 📜 Tab Switch Log */}
      <div
        style={{
          position: "fixed",
          bottom: "10px",
          left: "20px",
          backgroundColor: "rgba(17,24,39,0.9)",
          padding: "10px 16px",
          borderRadius: "8px",
          fontSize: "0.8rem",
          color: "#9ca3af",
        }}
      >
        Tab switches: {tabSwitchCount}
        <br />
        {tabSwitchLog.map((log, i) => (
          <div key={i}>• {log.time}</div>
        ))}
      </div>
    </div>
  );
}
