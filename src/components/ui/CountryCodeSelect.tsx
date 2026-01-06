import { useState, useRef, useEffect} from "react";
import { ChevronDown } from "lucide-react";
import { CountryCode } from "@/types";

interface CountryCodeSelectProps {
  value: string;
  onChange: (value: string) => void;
  label?: string;
  countryCodes: CountryCode[];
}

const CountryCodeSelect = ({
  value,
  onChange,
  label,
  countryCodes,
}: CountryCodeSelectProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Fermer le dropdown quand on clique en dehors
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Fermer avec la touche Escape
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleSelect = (countryCode: string) => {
    onChange(countryCode);
    setIsOpen(false);
  };

  return (
    <div className="w-full relative" ref={containerRef}>
      {/* Bouton principal */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="peer w-full bg-transparent text-gray-700 border border-gray-400 px-3 py-3 transition duration-300 ease focus:outline-none focus:border-gray-800 focus:ring-1 focus:ring-gray-800 hover:border-gray-500 font-rawline text-left flex items-center justify-between"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <span>{value}</span>
        <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </button>

      {/* Label flottant */}
      {label && (
        <label className="absolute cursor-text bg-white px-1 left-2 -top-3 text-label font-rawline font-bold scale-90 pointer-events-none">
          {label}
        </label>
      )}

      {/* Liste déroulante */}
      {isOpen && (
        <ul
          className="absolute z-50 mt-1 w-max min-w-full max-h-60 overflow-auto bg-white border border-gray-400 shadow-lg"
          role="listbox"
        >
          {countryCodes.map((country) => (
            <li
              key={country.codeRegion}
              role="option"
              aria-selected={value === `+${country.indicatifPays}`}
              className={`px-3 py-2 cursor-pointer hover:bg-gray-100 font-rawline text-base ${
                value === `+${country.indicatifPays}` ? "bg-gray-50 font-semibold" : ""
              }`}
              onClick={() => handleSelect(`+${country.indicatifPays}`)}
            >
              +{country.indicatifPays} ({country.pays})
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default CountryCodeSelect;
