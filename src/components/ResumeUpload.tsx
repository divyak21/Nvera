"use client";

import { useRef, useState } from "react";

interface Props {
  setFile: (file: File | null) => void;
}

export default function ResumeUpload({ setFile }: Props) {
  const [fileName, setFileName] = useState<string>("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setFile(file); // update parent state
    setFileName(file ? file.name : "");
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleCancel = () => {
    setFile(null);
    setFileName("");
    if (fileInputRef.current) fileInputRef.current.value = ""; // clear input
  };

  return (
    <div className="modal animate-fade-in">
      <div className="modal-header">
        <div className="modal-logo">
          <span className="logo-circle">📁</span>
        </div>
        <button className="btn-close" onClick={handleCancel}>✕</button>
      </div>

      <div className="modal-body">
        <p className="modal-title">Upload a file</p>
        <p className="modal-description">Attach the file below</p>

        <button className="upload-area" onClick={handleUploadClick}>
          <input
            type="file"
            accept=".pdf,.doc,.docx"
            ref={fileInputRef}
            style={{ display: "none" }}
            onChange={handleFileChange}
          />
          <span className="upload-area-icon">📂</span>
          <span className="upload-area-title">Drag Resume here to upload.</span>
          <span className="upload-area-description">
            Alternatively, select a file by <br />
            <strong>clicking here</strong>
          </span>
        </button>

        {fileName && (
          <div style={{ marginTop: "15px", display: "flex", alignItems: "center", gap: "10px" }}>
            {/* SVG Checkmark */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="#56b887ff"
            >
              <path d="M20.285 6.709l-11.025 11.025-5.545-5.546 1.414-1.414 4.131 4.131 9.611-9.611z"/>
            </svg>
            <span style={{ fontWeight: "bold", color: "#4576e9ff" }}>{fileName}</span>
          </div>
        )}
      </div>

      <div className="modal-footer">
        <button className="btn-secondary" onClick={handleCancel}>Cancel</button>
        {/* <button className="btn-primary" onClick={handleUploadClick}>Upload File</button> */}
      </div>
    </div>
  );
}
