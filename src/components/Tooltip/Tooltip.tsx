import React, { ReactNode } from "react";
import "./tooltip.css";

interface TooltipProps {
  children: ReactNode;
  content: string;
  position?: "top" | "bottom" | "left" | "right";
  className?: string;
}

const Tooltip = ({ children, content, position = "top", className }: TooltipProps) => {
  return (
    <span className={`Aurora_Tooltip_wrapper${className ? ` ${className}` : ""}`}>
      {children}
      <span
        role="tooltip"
        className={`Aurora_Tooltip Aurora_Tooltip_${position}`}
      >
        {content}
      </span>
    </span>
  );
};

export default Tooltip;
