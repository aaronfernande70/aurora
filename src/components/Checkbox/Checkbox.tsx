import React from "react";
import "./checkbox.css";

interface CheckboxProps {
  label: string;
  checked?: boolean;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  disabled?: boolean;
  className?: string;
}

const Checkbox = ({ label, checked, onChange, disabled, className }: CheckboxProps) => {
  return (
    <label className={`Aurora_Checkbox${disabled ? " Aurora_Checkbox_disabled" : ""}${className ? ` ${className}` : ""}`}>
      <input
        type="checkbox"
        className="Aurora_Checkbox_input"
        checked={checked}
        onChange={onChange}
        disabled={disabled}
      />
      <span className="Aurora_Checkbox_label">{label}</span>
    </label>
  );
};

export default Checkbox;
