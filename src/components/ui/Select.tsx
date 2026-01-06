import { SelectHTMLAttributes } from "react";
import { AlertCircle } from "lucide-react";

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  label?: string;
  error?: string;
  children: React.ReactNode;
}

const Select = ({
  value,
  onChange,
  label,
  error,
  required = false,
  className = "",
  children,
  ...props
}: SelectProps) => {
  if (label) {
    return (
      <div className="w-full">
        <div className="relative">
          <select
            value={value}
            onChange={onChange}
            className={`peer w-full bg-transparent text-gray-700 border ${error ? 'border-red-600' : 'border-gray-400'} px-3 py-3 ${error ? 'pr-10' : ''} transition duration-300 ease focus:outline-none ${error ? 'focus:border-red-600 focus:ring-1 focus:ring-red-600' : 'focus:border-gray-800 focus:ring-1 focus:ring-gray-800 hover:border-gray-500'} font-rawline ${className}`}
            required={required}
            {...props}
          >
            {children}
          </select>
          {error && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
              <AlertCircle className="w-5 h-5 text-red-600" />
            </div>
          )}
          <label className={`absolute cursor-text bg-white px-1 left-2 -top-3 ${error ? 'text-red-600' : 'text-label'} font-rawline font-bold scale-90 pointer-events-none`}>
            {label}
          </label>
        </div>
        {error && (
          <p className="mt-2 text-sm text-red-600 font-rawline">
            {error}
          </p>
        )}
      </div>
    );
  }

  return (
    <select
      value={value}
      onChange={onChange}
      className={`w-full px-3 py-3 border border-gray-400 text-base text-gray-700 focus:outline-none focus:border-gray-800 focus:ring-1 focus:ring-gray-800 transition-colors font-rawline ${className}`}
      required={required}
      {...props}
    >
      {children}
    </select>
  );
};

export default Select;