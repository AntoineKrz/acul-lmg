import { ButtonHTMLAttributes, ReactNode } from "react";
// import { useOrganization } from "@hooks/useOrganization";

// Primary Button
interface PrimaryButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  organizationType: "LMG" | "CNP";
}

export const PrimaryButton = ({
  type = "button",
  onClick,
  children,
  className = "",
  organizationType,
  ...props
}: PrimaryButtonProps) => {
  const isLMG = organizationType === "LMG";

  // CNP uses less rounded corners, LMG uses fully rounded corners
  const borderRadiusClass = isLMG ? "rounded-full" : "rounded-lg";
  const primaryBgClass = isLMG ? "bg-brand-primary-lmg" : "bg-brand-primary-cnp";
  const primaryBorderClass = isLMG ? "border-brand-primary-lmg" : "border-brand-primary-cnp";
  const focusOutlineClass = isLMG ? "focus-visible:outline-brand-primary-lmg" : "focus-visible:outline-brand-primary-cnp";

  return (
    <button
      type={type}
      onClick={onClick}
      className={`w-full md:max-w-xs ${borderRadiusClass} ${primaryBgClass} border ${primaryBorderClass} text-base leading-7 text-white py-3.5 cursor-pointer transition-all duration-300 ease-in-out will-change-transform hover:-translate-y-1 hover:bg-brand-primary-dark hover:border-transparent hover:shadow-md focus-visible:bg-brand-primary-dark focus-visible:border-transparent focus-visible:outline focus-visible:outline-[3px] ${focusOutlineClass} focus-visible:outline-offset-[5px] relative text-center z-[5] font-manrope font-normal ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

// Icon Button
interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  ariaLabel?: string;
}

export const IconButton = ({
  onClick,
  children,
  className = "",
  ariaLabel,
  ...props
}: IconButtonProps) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`transition-colors ${className}`}
      aria-label={ariaLabel}
      {...props}
    >
      {children}
    </button>
  );
};

export default IconButton;
