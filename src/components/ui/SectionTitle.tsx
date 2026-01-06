import React from "react";
// import { useOrganization } from "@hooks/useOrganization";

interface SectionTitleProps {
  children: React.ReactNode;
  className?: string;
  organizationType: "LMG" | "CNP";
}

const SectionTitle: React.FC<SectionTitleProps> = ({ children, className = "", organizationType }) => {
  const isLMG = organizationType === "LMG";
  const titleColor = isLMG ? 'text-brand-title-lmg' : 'text-brand-title-cnp';

  return (
    <h2 className={`text-base font-manrope font-semibold mb-4 whitespace-nowrap ${titleColor} ${className}`}>
      {children}
    </h2>
  );
};

export default SectionTitle;
