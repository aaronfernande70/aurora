import Checkbox from "../../components/Checkbox";

export default {
  component: Checkbox,
};

export const Default = {
  args: {
    label: "Accept terms and conditions",
    checked: false,
  },
};

export const Checked = {
  args: {
    label: "Remember me",
    checked: true,
  },
};

export const Disabled = {
  args: {
    label: "Unavailable option",
    disabled: true,
  },
};

export const DisabledChecked = {
  args: {
    label: "Pre-selected (locked)",
    checked: true,
    disabled: true,
  },
};
