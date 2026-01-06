import { ReactNode } from "react";
import { X } from "lucide-react";
import { IconButton } from "./Button";
// import { useOrganization } from "@hooks/useOrganization";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  organizationType: "LMG" | "CNP";
}

const Modal = ({ isOpen, onClose, title, children, organizationType }: ModalProps) => {
  const isLMG = organizationType === "LMG";
  const titleColor = isLMG ? 'text-brand-title-lmg' : 'text-brand-title-cnp';
  const borderRadiusClass = isLMG ? 'rounded-2xl' : 'rounded-none';
  const modalBaseFontClass = isLMG ? "" : "font-rawline";
  const titleFontClass = isLMG
    ? "font-work-sans font-bold"     // 700
    : "font-rawline font-semibold"; // 600

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4"
      onClick={onClose}
    >
      <div
        className={`relative bg-white shadow-xl max-w-4xl w-full p-7 md:px-7 md:py-12 ${borderRadiusClass} ${modalBaseFontClass}`}
        onClick={(e) => e.stopPropagation()}
      >
        <IconButton
          onClick={onClose}
          className={`absolute top-4 right-5 md:right-6 hover:bg-brand-hover-bg rounded-full p-1 ${titleColor} hover:${titleColor}/80`}
          ariaLabel="Fermer"
        >
          <X className="w-7 h-7" />
        </IconButton>

        <h2 className={`${titleFontClass} text-[24px] leading-[32px] md:text-[32px] md:leading-[44px] py-7 ${titleColor}`}>
          {title}
        </h2>

        {children}
      </div>
    </div>
  );
};

export default Modal;