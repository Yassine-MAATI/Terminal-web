import { useState } from "react";
import TerminalWindow from "./TerminalWindow.jsx";

export default function Desktop({ bg, children }) {
  return (
    <main
      className="desktop"
      style={{ backgroundImage: `url("/${bg}")` }}
    >
      <div className="desktop-overlay" />

      <TerminalWindow />

      {children}
    </main>
  );
}
