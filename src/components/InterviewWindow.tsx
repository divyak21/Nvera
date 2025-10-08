"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";

// Client-only import for Vapi AI widget
const VapiWidget = dynamic(() => import("./VapiWidget"), { ssr: false });

interface InterviewWindowProps {
  started: boolean;
}

export default function InterviewWindow({ started }: InterviewWindowProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [chatWidth, setChatWidth] = useState(350);
  const [isDragging, setIsDragging] = useState(false);
  const [warning, setWarning] = useState(false);
  const [tabSwitchCount, setTabSwitchCount] = useState(0);
  const [tabSwitchLog, setTabSwitchLog] = useState<{ time: string }[]>([]);
  const router = useRouter();

  // Initialize candidate camera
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
    const handleVisibilityChange = () => {
      if (document.hidden) {
        const timestamp = new Date().toLocaleString();
        setWarning(true);
        setTabSwitchCount((prev) => prev + 1);

        setTabSwitchLog((prev) => {
          const updatedLog = [...prev, { time: timestamp }];
          localStorage.setItem("NVERA_tab_switch_log", JSON.stringify(updatedLog));
          return updatedLog;
        });

        if (tabSwitchCount + 1 >= 3) {
          alert("Interview ended due to multiple tab switches.");
          router.push("/interview/thankyou");
        }
      }
    };

    if (started) document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, [started, tabSwitchCount, router]);

  // Hide warning overlay after 6s
  useEffect(() => {
    if (warning) {
      const timer = setTimeout(() => setWarning(false), 6000);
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
      className="interview-window"
      style={{
        display: "flex",
        width: "100vw",
        height: "100vh",
        backgroundColor: "#111827",
        color: "white",
        position: "relative",
        overflow: "hidden",
        justifyContent: "center",
        alignItems: "center",
        gap: "30px",
      }}
    >
      {/* Candidate Section */}
      <div
        className="candidate-section"
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          minWidth: "250px",
        }}
      >
        <h3>Candidate</h3>
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          style={{
            width: "450px",
            height: "400px",
            borderRadius: "24px",
            backgroundColor: "#111827",
            objectFit: "cover",
          }}
        />
      </div>

      {/* AI Interviewer Section */}
      <div
        className="ai-section"
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          position: "relative",
          minWidth: "250px",
        }}
      >
        <h3> NVERA (AI Interviewer)
        </h3>
        <img
          src="/ai_interviewer.gif"
          alt="AI Interviewer"
          className={`ai-video ${started ? "pulse-animation" : ""}`}
          style={{
            width: "400px",
            height: "400px",
            borderRadius: "24px",
            objectFit: "cover",
            backgroundColor: "#111827",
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

      {/* Vapi AI Chat Panel */}
      <aside
        style={{
          width: chatWidth,
          height: "0vh",
          position: "fixed",
          right: 0,
          top: 0,
          backgroundColor: "#111827",
          padding: "0px",
          
          zIndex: 10,
        }}
      >
        <VapiWidget />
      </aside>

      {/* Resize Handle */}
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

      {/* Warning Overlay */}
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

      {/* Tab Switch Log */}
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



// New code 
// "use client";

// import { useEffect, useState } from "react";
// import Image from "next/image";
// import { vapi } from "@/lib/vapi.sdk"; // Make sure this uses NEXT_PUBLIC_VAPI_WEB_TOKEN
// import styles from "./InterviewWindow.module.css"; // optional CSS module

// interface InterviewWindowProps {
//   started?: boolean;
// }

// export default function InterviewWindow({ started }: InterviewWindowProps) {
//   const [callStarted, setCallStarted] = useState(false);
//   const [isSpeaking, setIsSpeaking] = useState(false);

//   useEffect(() => {
//     const onCallStart = () => setCallStarted(true);
//     const onSpeechStart = () => setIsSpeaking(true);
//     const onSpeechEnd = () => setIsSpeaking(false);
//     const onCallEnd = () => setCallStarted(false);

//     vapi.on("call-start", onCallStart);
//     vapi.on("call-end", onCallEnd);
//     vapi.on("speech-start", onSpeechStart);
//     vapi.on("speech-end", onSpeechEnd);

//     return () => {
//       vapi.off("call-start", onCallStart);
//       vapi.off("call-end", onCallEnd);
//       vapi.off("speech-start", onSpeechStart);
//       vapi.off("speech-end", onSpeechEnd);
//     };
//   }, []);

//   const startInterview = async () => {
//     const assistantId = process.env.NEXT_PUBLIC_VAPI_ASSISTANT_ID;
//     if (!assistantId) {
//       console.error("Assistant ID missing! Check your .env.local");
//       return;
//     }

//     try {
//       await vapi.start(assistantId, {
//         variableValues: { username: "Candidate" },
//         initialMessage: "Hi",
//       });
//     } catch (error) {
//       console.error("Vapi start error:", error);
//     }
//   };

//   return (
//     <div
//       style={{
//         display: "flex",
//         flexDirection: "column",
//         alignItems: "center",
//         justifyContent: "center",
//         minHeight: "100vh",
//         gap: "40px",
//         backgroundColor: "#0d1117",
//         color: "white",
//         padding: "20px",
//       }}
//     >
//       {/* AI Interviewer Card */}
//       <div
//         style={{
//           display: "flex",
//           alignItems: "center",
//           gap: "20px",
//           backgroundColor: "#1f2937",
//           padding: "20px",
//           borderRadius: "12px",
//         }}
//       >
//         <img
//   src="https://www.nisum.com/hs-fs/hubfs/WP3%20-%20Home%20Page/wp3-%20%20business%20agility/Nisum-gif.gif?width=200&height=200&name=Nisum-gif.gif"
//   alt="AI Logo"
//   width={80}
//   height={80}
// />
//         <h2>VERA (AI Interviewer)</h2>
//         {isSpeaking && <span style={{ marginLeft: "10px" }}>🎤 Speaking...</span>}
//       </div>

//       {/* Candidate Card */}
//       <div
//         style={{
//           display: "flex",
//           flexDirection: "column",
//           alignItems: "center",
//           gap: "10px",
//           backgroundColor: "#1f2937",
//           padding: "20px",
//           borderRadius: "12px",
//         }}
//       >
//         <Image
//           src="/user-avatar.png"
//           alt="Candidate"
//           width={100}
//           height={100}
//           style={{ borderRadius: "50%" }}
//         />
//         <h2>Candidate</h2>
//       </div>

//       {/* Start Interview Button */}
//       {!callStarted && (
//         <button
//           onClick={startInterview}
//           style={{
//             padding: "12px 24px",
//             fontSize: "18px",
//             borderRadius: "8px",
//             backgroundColor: "#3b82f6",
//             color: "white",
//             border: "none",
//             cursor: "pointer",
//           }}
//         >
//           Start Interview
//         </button>
//       )}
//     </div>
//   );
// }
