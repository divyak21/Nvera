import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    const { candidateName, candidateEmail, hrEmail, startTime, endTime, duration, switchCount, log } = await req.json();

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: "yourgmail@gmail.com",
        pass: "your-app-password",
      },
    });

    const html = `
      <h2>Interview Feedback Report - NVERA</h2>
      <p><strong>Candidate:</strong> ${candidateName}</p>
      <p><strong>Email:</strong> ${candidateEmail}</p>
      <p><strong>Start Time:</strong> ${new Date(startTime).toLocaleString()}</p>
      <p><strong>End Time:</strong> ${new Date(endTime).toLocaleString()}</p>
      <p><strong>Duration:</strong> ${duration} minutes</p>
      <p><strong>Tab Switches:</strong> ${switchCount}</p>
      <ul>${log.map((l: { time: string }) => `<li>${l.time}</li>`).join("")}</ul>
      <p>Best regards,<br/>NVERA AI HR System</p>
    `;

    await transporter.sendMail({
      from: "NVERA AI <disingh@nisum.com>",
      to: `${candidateEmail}, ${hrEmail}`,
      subject: `Interview Report - ${candidateName}`,
      html,
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ success: false, error: "Email failed" });
  }
}
