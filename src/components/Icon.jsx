import React from "react";

export default function Icon({ id, className = "ico" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <use href={`#${id}`} />
    </svg>
  );
}
