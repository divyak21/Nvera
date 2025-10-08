// ChatPanel.tsx
"use client";
import { useEffect } from "react";

export default function ChatPanel() {
  useEffect(() => {
    // Load Vapi widget script only once
    const existingScript = document.getElementById("vapi-widget-script");
    if (!existingScript) {
      const script = document.createElement("script");
      script.src = "https://unpkg.com/@vapi-ai/client-sdk-react/dist/embed/widget.umd.js";
      script.async = true;
      script.type = "text/javascript";
      script.id = "vapi-widget-script";
      document.body.appendChild(script);
    }
  }, []);

  return (
    <div style={{ width: "100%", height: "100%" }}>
      <vapi-widget
        public-key="de21bcd4-cc3c-4477-ac45-b0bee10cd8d1"
        assistant-id="1838f45a-490c-4365-be5f-20e0d5f65c63"
        mode="chat"
        theme="dark"
        base-bg-color="#000000"
        accent-color="#090c37"
        cta-button-color="#000000"
        cta-button-text-color="#ffffff"
        border-radius="large"
        size="full"
        position="bottom-right"
        title="TALK WITH NVERA"
        start-button-text="Start"
        end-button-text="End Call"
        chat-first-message="Hey, How can I help you today?"
        chat-placeholder="Type your message..."
        voice-show-transcript="true"
        consent-required="true"
        consent-title="Terms and conditions"
        consent-content='By clicking "Agree," and each time I interact with this AI agent, I consent to the recording, storage, and sharing of my communications with third-party service providers, and as otherwise described in our Terms of Service.'
        consent-storage-key="vapi_widget_consent"
      ></vapi-widget>
    </div>
  );
}
