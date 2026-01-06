import { ReactNode, useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

interface AccordionItemProps {
  title: string;
  children: ReactNode;
  isOpen: boolean;
  onToggle: () => void;
  organizationType: "LMG" | "CNP";
}

export const AccordionItem = ({
  title,
  children,
  isOpen,
  onToggle,
  organizationType
}: AccordionItemProps) => {
  
  const isLMG = organizationType === "LMG";
  const titleColor = isLMG ? 'text-brand-title-lmg' : 'text-brand-title-cnp';
  const linkColor = isLMG ? 'text-brand-link-lmg' : 'text-brand-link-cnp';
  const titleFontClass = isLMG ? "font-manrope" : "font-rawline";

  return (
    <div className="border-b border-gray-300 last:border-b-0">
      <button
        type="button"
        onClick={onToggle}
        className="w-full flex items-center justify-between py-4 text-left hover:bg-gray-50 transition-colors"
      >
        <h3 className={`${titleFontClass} font-semibold text-base leading-6 md:text-lg md:leading-7 pr-4 ${titleColor}`}>
          {title}
        </h3>
        <div className={`flex-shrink-0 ${titleColor}`}>
          {isOpen ? (
            <ChevronUp className={`w-7 h-7 ${linkColor}`} />
          ) : (
            <ChevronDown className={`w-7 h-7 ${linkColor}`} />
          )}
        </div>
      </button>

      {isOpen && (
        <div className="pb-6 font-bold">
          <div className="space-y-6 font-bold">{children}</div>
        </div>
      )}
    </div>
  );
};

interface AccordionSubItemProps {
  title: string;
  children: ReactNode;
  organizationType: "LMG" | "CNP";
}

export const AccordionSubItem = ({ title, children, organizationType }: AccordionSubItemProps) => {
  const isLMG = organizationType === "LMG";
  const bodyFontClass = isLMG ? "font-manrope" : "font-rawline";

  return (
    <div>
      <h4 className={`${bodyFontClass} font-semibold text-base leading-6 md:text-lg md:leading-7`}>
        {title}
      </h4>
      <div className={`${bodyFontClass} font-normal text-base leading-6 md:text-lg md:leading-7`}>
        {children}
      </div>
    </div>
  );
};

interface AccordionProps {
  children: ReactNode;
}

export const Accordion = ({ children }: AccordionProps) => {
  return <div className="divide-y divide-gray-300">{children}</div>;
};

// Hook to manage accordion state
// eslint-disable-next-line react-refresh/only-export-components
export const useAccordion = (defaultOpenIndex: number | null = null) => {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpenIndex);

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return { openIndex, toggleItem };
};