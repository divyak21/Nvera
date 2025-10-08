"use client";
import { useEffect, useState } from "react";

export default function ThankYouPage() {
  const [emailStatus, setEmailStatus] = useState<string>("Sending feedback...");
  const [switchLog, setSwitchLog] = useState<{ time: string }[]>([]);

  useEffect(() => {
    // Get tab-switch logs
    const logData = localStorage.getItem("NVERA_tab_switch_log");
    const parsedLog = logData ? JSON.parse(logData) : [];
    setSwitchLog(parsedLog);

    // Dummy candidate email (in real use, extract from resume)
    const candidateEmail = "candidate@example.com";
    const hrEmail = "disingh@nisum.com";

    // Send feedback mail
    async function sendFeedback() {
      try {
        const res = await fetch("/interview/api/sendFeedback", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            candidateEmail,
            hrEmail,
            switchCount: parsedLog.length,
            log: parsedLog,
          }),
        });

        const result = await res.json();
        if (result.success) setEmailStatus("Feedback email sent successfully!");
        else setEmailStatus(" Failed to send feedback email.");
      } catch (error) {
        setEmailStatus("Error sending feedback email.");
        console.error(error);
      }
    }

    sendFeedback();
  }, []);

  return (
    <div
      style={{
        height: "100vh",
        background: "#020024",
        background: "linear-gradient(90deg, rgba(2, 0, 36, 1) 12%, rgba(17, 17, 107, 1) 69%, rgba(6, 6, 31, 1) 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        color: "white",
        padding: "20px",
      }}
    >
      <h1 style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>
         Thank You for Attending the Interview!
      </h1>
      <p style={{ fontSize: "1.2rem", marginBottom: "2rem", textAlign: "center" }}>
        We appreciate your time and effort. Our HR team will reach out to you shortly.
      </p>

      <div
        style={{
          backgroundColor: "#0f172a",
          padding: "20px 40px",
          borderRadius: "12px",
          color: "#cbd5e1",
          fontSize: "1rem",
        }}
      >
        <h3><strong>Interview Summary</strong></h3>
        <p>Tab switches detected: {switchLog.length}</p>
        <ul>
          {switchLog.map((log, i) => (
            <li key={i}> {log.time}</li>
          ))}
        </ul>
      </div>

      <p style={{ marginTop: "2rem", fontSize: "1rem", color: "#9ca3af" }}>
        {emailStatus}
      </p>
    </div>
  );
}
