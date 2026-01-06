import { ReactNode } from "react";

interface HelpSectionProps {
  title?: string;
  children: ReactNode;
  organizationType: "LMG" | "CNP";
}

const HelpSection = ({ title, children, organizationType  }: HelpSectionProps) => {
  const isLMG = organizationType === "LMG";
  const bodyFontClass = isLMG ? "font-manrope" : "font-rawline";

  return (
    <div className={`mb-6 last:mb-0 leading-6 ${bodyFontClass}`}>
      {title && (
        <h3 className="font-bold">
          {title}
        </h3>
      )}
      <div className="space-y-4 md:text-lg md:leading-7">
        {children}
      </div>
    </div>
  );
};

export default HelpSection;
