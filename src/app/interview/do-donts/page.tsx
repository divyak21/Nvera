"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Timer from "@/components/Timer";

export default function DoDonts() {
  const [timeUp, setTimeUp] = useState(false);

  return (
    <div className="flex-col flex-center" style={{ minHeight: '100vh', padding: '20px' }}>
      <div className="card">
        <h2 style={{ fontSize: '1.5rem', marginBottom: '10px' }}>Do’s & Don’ts</h2>
        <ul style={{ paddingLeft: '20px', marginBottom: '15px' }}>
          <li>Sit in a quiet, well-lit room</li>
          <li>Keep your webcam and microphone on</li>
          <li>Have your resume and ID ready</li>
          <li>Be honest and attentive</li>
          <li>Don’t get distracted or use phones</li>
        </ul>

        <Timer seconds={60} onComplete={() => setTimeUp(true)} />

        {timeUp && (
          <Link href="/interview/session">
            <button className="primary" style={{ marginTop: '20px' }}>Start Now</button>
          </Link>
        )}
      </div>
    </div>
  );
}
