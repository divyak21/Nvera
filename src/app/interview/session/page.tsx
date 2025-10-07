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
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        padding: "20px",
        backgroundColor: "#111827",
        color: "#ffffff",
        position: "relative",
      }}
    >
      <header
        style={{
          textAlign: "center",
          fontSize: "2rem",
          fontWeight: "bold",
          marginBottom: "20px",
        }}
      >
        NVERA Interview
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
