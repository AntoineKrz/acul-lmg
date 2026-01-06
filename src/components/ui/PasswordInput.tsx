import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import IconButton from "./Button";

interface PasswordInputProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder: string;
  required?: boolean;
  className?: string;
  error?: string;
}

const PasswordInput = ({
  value,
  onChange,
  placeholder,
  required = false,
  className = "",
  error,
}: PasswordInputProps) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className={className}>
      <div className="relative">
        <input
          type={showPassword ? "text" : "password"}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          className={`peer w-full placeholder:text-label focus:placeholder:opacity-0 border ${error ? 'border-error' : 'border-gray-400'} px-3 py-3 pr-12 transition duration-300 ease focus:outline-none ${error ? 'focus:border-error focus:ring-1 focus:ring-error' : 'focus:border-gray-800 focus:ring-1 focus:ring-gray-800 hover:border-gray-500'} font-rawline bg-white autofill:bg-white autofill:shadow-[inset_0_0_0px_1000px_rgb(255,255,255)]`}
        />
        <IconButton
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
          ariaLabel={showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"}
        >
          {showPassword ? <EyeOff className="w-6 h-6" /> : <Eye className="w-6 h-6" />}
        </IconButton>
        <label className="absolute cursor-text bg-white px-1 left-2.5 top-3 text-label font-rawline transition-all transform origin-left opacity-0 peer-focus:opacity-100 peer-focus:-top-3 peer-focus:left-2.5 peer-focus:font-bold peer-focus:text-label peer-focus:scale-90 peer-[:not(:placeholder-shown)]:opacity-100 peer-[:not(:placeholder-shown)]:-top-3 peer-[:not(:placeholder-shown)]:left-2.5 peer-[:not(:placeholder-shown)]:font-bold peer-[:not(:placeholder-shown)]:text-label peer-[:not(:placeholder-shown)]:scale-90 pointer-events-none">
          {placeholder}
        </label>
      </div>
      {error && error.trim() && (
        <p className="mt-1 text-base text-error font-rawline">
          {error}
        </p>
      )}
    </div>
  );
};

export default PasswordInput;
