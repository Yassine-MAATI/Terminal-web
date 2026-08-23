import { useState } from "react";
import Desktop from "./components/Desktop.jsx";

export default function App() {
  const [bg] = useState("desktop-bg.jpg");

  return (
    <Desktop bg={bg}>
      <TerminalWindow />
    </Desktop>
  );
}

function TerminalWindow() {
  return <div>{/* TerminalWindow is implemented in Desktop.jsx for now. */}</div>;
}
