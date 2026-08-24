import { useState } from "react";
import Desktop from "./components/Desktop.jsx";
import TerminalWindow from "./components/TerminalWindow.jsx";
import LockScreen from "./components/LockScreen.jsx";

export default function App() {
  const [bg] = useState("desktop-bg.jpg");
  const [loggedIn, setLoggedIn] = useState(false);

  return loggedIn ? (
    <Desktop bg={bg}>
      <TerminalWindow />
    </Desktop>
  ) : (
    <LockScreen setloggedIn={setLoggedIn} />
  );
}
