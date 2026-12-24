import React from "react";
import whale from "./whale.png";

export function WhaleIcon({ size = 20 }: { size?: number }) {
  return (
    <img
      src={whale}
      alt=""
      width={size}
      height={size}
      draggable={false}
      style={{ display: "block", flexShrink: 0 }}
    />
  );
}
