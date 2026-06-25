import React, { ReactNode } from "react";
import "./badge.css";

interface BadgeProps {
  children: ReactNode | string;
  variant?: "default" | "success" | "warning" | "error" | "info";
  className?: string;
}

const Badge = ({ children, variant = "default", className }: BadgeProps) => {
  return (
    <span className={`Aurora_Badge Aurora_Badge_${variant}${className ? ` ${className}` : ""}`}>
      {children}
    </span>
  );
};

export default Badge;
