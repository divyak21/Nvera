"use client";
import React from "react";
import "./LandingPage.css";
import bgBanner from "@/public/bg_banner.jpeg"; // make sure image is in public folder

export default function LandingPage() {
  return (
    <div className="landing-page">
      {/* Hero Section */}
      <section
        className="hero-section"
        style={{ backgroundImage: `url(${bgBanner.src})` }}
      >
        <div className="hero-content">
          <h1>Welcome to NVERA</h1>
          <p>
            NISUM's AI-driven interview platform designed to streamline your
            interview experience.
          </p>
        </div>
      </section>

      {/* About Company */}
      <section className="about-company">
        <h2>About NISUM</h2>
        <p>
          Nisum is a leading technology consulting partner based in Silicon
          Valley that designs and builds custom digital commerce platforms. We
          specialize in software development, digital strategy and
          transformation, insights and analytics, business agility, and
          blockchain. Founded in 2000 with the customer-centric motto “Building
          Success Together®,” we have grown professionals across North America,
          Latin America, India, and Pakistan. 
        </p>
        <p>
          As the preferred advisor to leading Fortune 500 brands, we help our
          clients achieve measurable business growth by building the advanced
          technology needed to excite end customers with immersive and seamless
          experiences across digital and physical channels.
        </p>
      </section>

      {/* How AI Interview Works */}
      <section className="how-it-works">
        <h2>How NVERA AI Interviews Work</h2>
        <ol>
          <li>Login with your credentials and start the AI interview.</li>
          <li>Follow the AI instructions to complete each section of the interview.</li>
          <li>Answer questions honestly; AI will evaluate based on your responses and behavior.</li>
          <li>Complete the interview within the given time.</li>
          <li>Receive feedback instantly once the interview ends.</li>
        </ol>
      </section>

      {/* Rules / Guidelines */}
      <section className="rules-section">
        <h2>Rules & Guidelines</h2>
        <ul>
          <li>Sit in a quiet, well-lit environment.</li>
          <li>Keep your webcam and microphone on at all times.</li>
          <li>Have your resume and ID ready for verification.</li>
          <li>Follow AI instructions carefully; do not switch tabs or use unauthorized tools.</li>
          <li>Stay honest and attentive during the entire process.</li>
        </ul>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <p>&copy; {new Date().getFullYear()} NISUM - NVERA AI Interview Platform</p>
      </footer>
    </div>
  );
}
