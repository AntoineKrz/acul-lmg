import { ChevronLeft } from "lucide-react";
// import { useOrganization } from "@hooks/useOrganization";

interface BackButtonProps {
  onClick?: () => void;
  children?: React.ReactNode;
  organizationType: "LMG" | "CNP";
}

const BackButton = ({ onClick, children = "Retour", organizationType }: BackButtonProps) => {

  const isLMG = organizationType === "LMG";
  const backButtonFontClass = isLMG ? "font-manrope" : "font-rawline";

  const handleClick = () => {
    if (onClick) {
      onClick();
    } else {
      window.history.back();
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`flex items-center gap-1 text-sm ${backButtonFontClass} ${isLMG ? 'text-brand-link-lmg' : 'text-brand-link-cnp'}`}
    >
      <ChevronLeft className="w-4 h-4" />
      {children}
    </button>
  );
};

export default BackButton;
