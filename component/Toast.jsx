import React from "react";
import "./Toast.css";

export default function Toast({ message, show }) {
  if (!show) return null;
  return (
    <div className="custom-toast">
      {message}
    </div>
  );
}
