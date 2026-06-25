import Select from "../../components/Select";

const options = [
  { value: "apple", label: "Apple" },
  { value: "banana", label: "Banana" },
  { value: "cherry", label: "Cherry" },
];

export default {
  component: Select,
};

export const Default = {
  args: {
    label: "Fruit",
    options,
    placeholder: "Select a fruit",
  },
};

export const WithValue = {
  args: {
    label: "Fruit",
    options,
    value: "banana",
  },
};

export const Disabled = {
  args: {
    label: "Fruit",
    options,
    placeholder: "Select a fruit",
    disabled: true,
  },
};

export const WithError = {
  args: {
    label: "Fruit",
    options,
    placeholder: "Select a fruit",
    error: "Please select an option",
  },
};
