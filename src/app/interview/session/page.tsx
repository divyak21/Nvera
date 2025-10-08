// "use client";
// import { useState } from "react";
// import InterviewWindow from "@/components/InterviewWindow";
// import ChatPanel from "@/components/ChatPanel";
// import StartInterviewOverlay from "@/components/StartInterviewOverlay";


// export default function Session() {
//   const [started, setStarted] = useState(false);

//   return (
//     <div style={{
//       minHeight: "100vh",
//       display: "flex",
//       flexDirection: "column",
//       padding: "20px",
//       backgroundColor: "#1e3a8a",
//       color: "white",
//       position: "relative"
//     }}>
//       <header style={{
//         textAlign: "center",
//         fontSize: "2rem",
//         fontWeight: "bold",
//         marginBottom: "20px",
//       }}>
//         NVERA Interview
//       </header>

//       <main style={{
//         flex: 1,
//         display: "flex",
//         gap: "20px",
//         flexWrap: "wrap",
//         justifyContent: "center",
//         alignItems: "flex-start",
//         filter: started ? "none" : "blur(3px)"  // blur behind overlay
//       }}>
//         {/* <InterviewWindow /> */}
//         <InterviewWindow started={started} />
//         {/* <ChatPanel /> */}
//       </main>

//       {!started && <StartInterviewOverlay onStart={() => setStarted(true)} />}
//     </div>
//   );
// }


//NEW CODE
"use client";
import { useState } from "react";
import InterviewWindow from "../../../components/InterviewWindow";
import StartInterviewOverlay from "../../../components/StartInterviewOverlay";

export default function Session() {
  const [started, setStarted] = useState(false);

  return (
    <div
      style={{
        minHeight: "70vh",
        display: "flex",
        flexDirection: "column",
        padding: "20px",
        backgroundColor: "#111827",
        color: "#ffffff",
        position: "relative",
      }}
    >
      <header>
        <h1 className="hero-title">
            <img
              src="https://www.nisum.com/hs-fs/hubfs/WP3%20-%20Home%20Page/wp3-%20%20business%20agility/Nisum-gif.gif?width=200&height=200&name=Nisum-gif.gif"
              alt="Nisum Logo"
              className="logo-in-title"
              style={{ width: "90px", height: "100px", marginRight: "7px" }}
            />
            VERA - ai Interviewer
          </h1>
      </header>

      <main
        style={{
          flex: 1,
          display: "flex",
          gap: "20px",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "flex-start",
          filter: started ? "none" : "blur(3px)",
        }}
      >
        <InterviewWindow started={started} />
      </main>

      {!started && <StartInterviewOverlay onStart={() => setStarted(true)} />}
    </div>
  );
}
