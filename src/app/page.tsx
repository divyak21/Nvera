"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import ResumeUpload from "@/components/ResumeUpload";
import DarkModeToggle from "@/components/DarkModeToggle";

export default function Home() {
  const router = useRouter();
  const [agreed, setAgreed] = useState(false);       // checkbox state
  const [proceeded, setProceeded] = useState(false); // proceed clicked
  const [uploadedFile, setUploadedFile] = useState<File | null>(null); // file state

  return (
    <main className="landing-page">
      {/* Dark mode toggle */}
      <div style={{ position: "absolute", top: "20px", right: "20px", zIndex: 10 }}>
        <DarkModeToggle />
      </div>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content animate-fade-in">
          <h1 className="hero-title">
            <img
              src="https://www.nisum.com/hs-fs/hubfs/WP3%20-%20Home%20Page/wp3-%20%20business%20agility/Nisum-gif.gif?width=200&height=200&name=Nisum-gif.gif"
              alt="Nisum Logo"
              className="logo-in-title"
              style={{ width: "90px", height: "100px", marginRight: "7px" }}
            />
            VERA
          </h1>
          <p className="hero-subtitle">
            Nisum Virtual Evaluation & Recruitment Assistant
          </p>
          {/* <button className="primary pulse">Start Interview</button> */}
        </div>
      </section>

      {/* About Company */}
      <section className="about-company animate-slide-up">
        <h2>About</h2>
        <p>
          NVERA (Nisum Virtual Evaluation & Recruitment Assistant) is an AI-powered recruitment platform designed to streamline and enhance the hiring process. It leverages advanced algorithms and intelligent automation to assist recruiters in evaluating candidates efficiently, reducing manual effort, and ensuring a fair, data-driven selection process. From screening resumes to scheduling interviews and providing insightful analytics, NVERA empowers organizations to hire the right talent faster while maintaining a seamless candidate experience.
        </p>
        <p>
          As the preferred advisor to leading Fortune 500 brands, we help clients
          achieve measurable business growth by building advanced technology for
          immersive and seamless experiences across digital and physical channels.
        </p>
      </section>

      {/* How AI Interview Works */}
      <section className="how-it-works animate-slide-up">
        <h2>How NVERA AI Interviews Work</h2>
        <ol>
          <li>Login with your credentials and start the AI interview.</li>
          <li>Follow the AI instructions to complete each section.</li>
          <li>Answer questions honestly; AI evaluates your responses and behavior.</li>
          <li>Complete the interview within the given time.</li>
          <li>Receive feedback instantly once the interview ends.</li>
        </ol>
      </section>

      {/* Rules / Guidelines */}
      <section className="rules-section animate-slide-up">
        <h2>Rules & Guidelines</h2>
        <ul>
          <li>Sit in a quiet, well-lit environment.</li>
          <li>Keep your webcam and microphone on at all times.</li>
          <li>Have your resume and ID ready for verification.</li>
          <li>Follow AI instructions carefully; do not switch tabs or use unauthorized tools.</li>
          <li>Stay honest and attentive during the entire process.</li>
        </ul>
      </section>

      {/* Agreement + Proceed */}
      {!proceeded && (
        <section className="resume-upload animate-fade-in">
          <label
            style={{ display: "flex", alignItems: "center", marginBottom: "20px", fontWeight: "bold" }}
          >
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              style={{ marginRight: "10px", width: "18px", height: "18px" }}
            />
            I agree to the rules and guidelines
          </label>

          <button
            className="primary"
            disabled={!agreed}
            style={{ marginTop: "10px", opacity: agreed ? 1 : 0.6, cursor: agreed ? "pointer" : "not-allowed" }}
            onClick={() => setProceeded(true)}
          >
            Proceed
          </button>
        </section>
      )}

      {/* Resume Upload Section - shown only after proceed */}
      {proceeded && (
        <section className="resume-upload animate-fade-in">
          <ResumeUpload setFile={setUploadedFile} />
          <button
            className={`primary ${uploadedFile ? "pulse-animation" : ""}`}
            disabled={!uploadedFile} // enabled only when a file exists
            style={{
              marginTop: "20px",
              opacity: uploadedFile ? 1 : 0.6,
              cursor: uploadedFile ? "pointer" : "not-allowed",
            }}
            onClick={() => router.push("/interview/session")}
          >
            Next: Start Interview
          </button>
        </section>
      )}

      {/* Footer */}
      <footer className="landing-footer animate-fade-in">
        <p>&copy; {new Date().getFullYear()} NISUM - NVERA AI Interview Platform</p>
      </footer>
    </main>
  );
}
