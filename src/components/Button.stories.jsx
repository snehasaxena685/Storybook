import Button from "./Button";

export default {
  title: "Example/Button",
  component: Button,
  argTypes: {
    onClick: { action: "clicked" },
  },
};

export const Primary = {
  args: {
    label: "Click Me",
  },
};

export const Secondary = {
  args: {
    label: "Cancel",
  },
};
