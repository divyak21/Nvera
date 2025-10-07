"use client";
import { createContext, useContext, useState, ReactNode } from "react";

type ResumeContextType = {
  file: File | null;
  setFile: (file: File | null) => void;
};

const ResumeContext = createContext<ResumeContextType>({ file: null, setFile: () => {} });

export const ResumeProvider = ({ children }: { children: ReactNode }) => {
  const [file, setFile] = useState<File | null>(null);

  return <ResumeContext.Provider value={{ file, setFile }}>{children}</ResumeContext.Provider>;
};

export const useResume = () => useContext(ResumeContext);

