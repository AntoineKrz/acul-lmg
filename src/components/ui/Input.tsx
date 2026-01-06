import { InputHTMLAttributes } from "react";
import { AlertCircle } from "lucide-react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder: string;
  label?: string;
  error?: string;
  full?: boolean;
  hideErrorIcon?: boolean;
}

const Input = ({
  type = "text",
  value,
  onChange,
  placeholder,
  label,
  error,
  full = false,
  hideErrorIcon = false,
  required = false,
  className = "",
  ...props
}: InputProps) => {
  const displayLabel = label || placeholder;

  return (
    <div className={`w-full ${full ? '' : 'max-w-xs'}`}>
      <div className="relative">
        <input
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`peer w-full placeholder:text-label focus:placeholder:opacity-0 border ${error ? 'border-error' : 'border-gray-400'} px-3 py-3 ${error && !hideErrorIcon ? 'pr-10' : ''} transition duration-300 ease focus:outline-none ${error ? 'focus:border-error focus:ring-1 focus:ring-error' : 'focus:border-gray-800 focus:ring-1 focus:ring-gray-800 hover:border-gray-500'} font-rawline bg-white autofill:bg-white autofill:shadow-[inset_0_0_0px_1000px_rgb(255,255,255)] ${className}`}
          required={required}
          {...props}
        />
        {error && !hideErrorIcon && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
            <AlertCircle className="w-5 h-5 text-error" />
          </div>
        )}
        <label className={`absolute cursor-text bg-white px-1 left-2.5 top-3 text-label font-rawline transition-all transform origin-left opacity-0 peer-focus:opacity-100 peer-focus:-top-3 peer-focus:left-2.5 peer-focus:font-bold peer-focus:text-label peer-focus:scale-90 peer-[:not(:placeholder-shown)]:opacity-100 peer-[:not(:placeholder-shown)]:-top-3 peer-[:not(:placeholder-shown)]:left-2.5 peer-[:not(:placeholder-shown)]:font-bold peer-[:not(:placeholder-shown)]:text-label peer-[:not(:placeholder-shown)]:scale-90 pointer-events-none`}>
          {displayLabel}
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

export default Input;