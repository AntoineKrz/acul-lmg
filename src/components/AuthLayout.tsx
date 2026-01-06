import { ReactNode } from "react";
import { getCommonAssetUrl } from "@/config/app-config";

interface AuthLayoutProps {
  title: string;
  children: ReactNode;
  variant?: "default" | "wide";
  backButton?: ReactNode;
  organizationType: "LMG" | "CNP";
}

const AuthLayout = ({
  title,
  children,
  variant = "default",
  backButton,
  organizationType,
}: AuthLayoutProps) => {
  const isLMG = organizationType === "LMG";
  
  const LOGO_LMG_URL = getCommonAssetUrl("logo_LMG_white.svg");
  const LOGO_CNP_URL = getCommonAssetUrl("logo_CNP_universal_login.png");
  const logoUrl = isLMG ? LOGO_LMG_URL : LOGO_CNP_URL;
  const logoAlt = isLMG ? "La Mutuelle Générale" : "CNP Assurances";
  
  const titleFontClass = isLMG
    ? "font-work-sans font-bold"
    : "font-rawline font-semibold";
  
  const containerMaxWidth = variant === "wide" ? "max-w-2xl md:mx-auto lg:ml-96" : "max-w-sm";

  // Classes logo selon organisation
  const logoClassDesktop = isLMG 
    ? "h-10 w-auto"
    : "h-20 w-auto";

  const logoClassMobile = isLMG 
    ? "h-12 w-auto"
    : "h-28 w-auto";

  return (
    <div className="min-h-screen bg-white md:bg-[#f9fcff] flex flex-col">
      {/* Header avec logo - visible uniquement sur desktop */}
      <header className="hidden md:block bg-white border-b border-gray-300">
        <div className="w-full max-w-7xl mx-auto px-6 lg:px-16 h-20 lg:h-24 flex items-center">
          <div className="flex items-center gap-2">
            <img
              src={logoUrl}
              alt={logoAlt}
              className={logoClassDesktop}
            />
          </div>
        </div>
      </header>

      {/* Bouton retour sur mobile - avant le logo */}
      {backButton && <div className="md:hidden px-2 py-4">{backButton}</div>}

      {/* Contenu principal */}
      <main
        className={`flex-1 flex flex-col ${
          variant === "wide" ? "md:items-start" : "items-center"
        } px-6 py-6 md:px-12 md:py-11 lg:py-11`}
      >
        {/* Logo centré - visible uniquement sur mobile */}
        <div className="md:hidden flex justify-center mb-8 mt-4">
          <img
            src={logoUrl}
            alt={logoAlt}
            className={logoClassMobile}
          />
        </div>

        <div className={`w-full ${containerMaxWidth}`}>
          {backButton && (
            <div className="hidden md:block mb-6">{backButton}</div>
          )}
          <h1 className={`text-2xl md:text-[32px] leading-snug font-bold mb-3 ${titleFontClass} ${isLMG ? 'text-brand-title-lmg' : 'text-brand-title-cnp'}`}>
            {title}
          </h1>
          {children}
        </div>
      </main>
    </div>
  );
};

export default AuthLayout;