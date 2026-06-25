import React from "react";
import Tooltip from "../../components/Tooltip";

export default {
  component: Tooltip,
};

export const Top = {
  args: {
    content: "Tooltip on top",
    position: "top",
    children: "Hover me",
  },
};

export const Bottom = {
  args: {
    content: "Tooltip on bottom",
    position: "bottom",
    children: "Hover me",
  },
};

export const Left = {
  args: {
    content: "Tooltip on left",
    position: "left",
    children: "Hover me",
  },
};

export const Right = {
  args: {
    content: "Tooltip on right",
    position: "right",
    children: "Hover me",
  },
};
