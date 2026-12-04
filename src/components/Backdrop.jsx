import React from "react";

export default function Backdrop() {
  return (
    <div className="backdrop" aria-hidden="true">
      <div className="aurora aurora--1" />
      <div className="aurora aurora--2" />
      <div className="aurora aurora--3" />
      <div className="grain" />
      <canvas id="stars" />
    </div>
  );
}
