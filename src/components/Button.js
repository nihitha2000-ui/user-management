import React from "react";
import { Button } from "antd";

const CustomButton = React.forwardRef(({ text, color, icon, ...rest }, ref) => {
  let type = "default";
  if (color === "primary") type = "primary";
  if (color === "danger") type = "primary";

  return (
    <Button
      ref={ref}
      type={type}
      danger={color === "danger"}
      icon={icon}
      {...rest}
    >
      {text}
    </Button>
  );
});

export default CustomButton;