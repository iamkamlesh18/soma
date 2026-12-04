import React from "react";
import sprite from "../../assets/partials/sprite.svg?raw";

export default function SvgSprite() {
  return (
    <div
      className="svg-sprite"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: sprite }}
    />
  );
}
