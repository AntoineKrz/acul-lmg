import { InputHTMLAttributes } from "react";

interface RadioProps extends InputHTMLAttributes<HTMLInputElement> {
  id: string;
  name: string;
  value: string;
  label: string;
  checked: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const Radio = ({
  id,
  name,
  value,
  label,
  checked,
  onChange,
  className = "",
  ...props
}: RadioProps) => {
  return (
    <div className={`flex items-center ${className}`}>
      <input
        type="radio"
        id={id}
        name={name}
        value={value}
        checked={checked}
        onChange={onChange}
        className="w-4 h-4 text-radio-checked border-radio-unchecked focus:ring-radio-checked focus:ring-2 cursor-pointer"
        {...props}
      />
      <label
        htmlFor={id}
        className="ml-4 text-sm font-manrope font-semibold cursor-pointer"
      >
        {label}
      </label>
    </div>
  );
};

export default Radio;
