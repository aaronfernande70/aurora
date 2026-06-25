import React from "react";
import "./select.css";

interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps {
  options: SelectOption[];
  label: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  placeholder?: string;
  disabled?: boolean;
  error?: string;
  className?: string;
}

const Select = ({
  options,
  label,
  value,
  onChange,
  placeholder,
  disabled,
  error,
  className,
}: SelectProps) => {
  return (
    <label className="Aurora_Select">
      {label}
      <select
        className={`Aurora_Select_control${error ? " Aurora_Select_control_error" : ""}${className ? ` ${className}` : ""}`}
        value={value}
        onChange={onChange}
        disabled={disabled}
      >
        {placeholder && (
          <option value="" disabled hidden>
            {placeholder}
          </option>
        )}
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && (
        <span role="alert" className="Aurora_Select_error">
          {error}
        </span>
      )}
    </label>
  );
};

export default Select;
