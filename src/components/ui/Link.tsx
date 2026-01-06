import { AnchorHTMLAttributes, ReactNode } from "react";
// import { useOrganization } from "@hooks/useOrganization";

// TextLink (liens rose avec soulignement - pour "Mot de passe oublié", etc.)
interface TextLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  children: ReactNode;
  organizationType?: "LMG" | "CNP";
}

export const TextLink = ({
  href = "#",
  onClick,
  children,
  className = "",
  organizationType,
  ...props
}: TextLinkProps) => {
  const isLMG = organizationType === "LMG";

  return (
    <a
      href={href}
      onClick={onClick}
      className={`inline-block text-base font-light ${isLMG ? 'text-brand-link-lmg' : 'text-brand-link-cnp'} underline font-manrope ${className}`}
      {...props}
    >
      {children}
    </a>
  );
};

