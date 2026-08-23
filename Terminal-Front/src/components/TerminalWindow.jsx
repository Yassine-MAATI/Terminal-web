import { useEffect, useRef, useState } from "react";
import { handleTerminalInput } from "../tools/cmd/main.js";
import { useVFSStore } from "../tools/vfsStore.js";

const WELCOME_LINES = [
  "Welcome to your Kitty-inspired terminal.",
  "This is an early version of the project.",
  "",
  "Type `help` to see the available commands.",
  "",
];

export default function TerminalWindow() {
  const [position, setPosition] = useState(() => {
    const saved = localStorage.getItem("window-position");

    if (saved) {
      return JSON.parse(saved);
    }

    return {
      x: (window.innerWidth - 900) / 2,
      y: (window.innerHeight - 600) / 2,
    };
  });

  useEffect(() => {
    localStorage.setItem("window-position", JSON.stringify(position));
  }, [position]);

  const [lines, setLines] = useState(WELCOME_LINES);
  const [input, setInput] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const currentDir = useVFSStore((state) => state.currentDir);

  const terminalRef = useRef(null);
  const dragRef = useRef({
    offsetX: 0,
    offsetY: 0,
  });

  useEffect(() => {
    if (!isDragging) return;

    const handleMouseMove = (event) => {
      setPosition({
        x: event.clientX - dragRef.current.offsetX,
        y: event.clientY - dragRef.current.offsetY,
      });
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isDragging]);

  const startDragging = (event) => {
    // Only the window header starts dragging.
    if (event.button !== 0) return;

    const rect = terminalRef.current.getBoundingClientRect();

    dragRef.current = {
      offsetX: event.clientX - rect.left,
      offsetY: event.clientY - rect.top,
    };

    setIsDragging(true);
  };

  const runCommand = (command) => {
    const trimmed = command.trim();

    if (!trimmed) {
      setLines((current) => [...current, `[${currentDir}] $> `]);
      return;
    }

    const [commandName] = trimmed.split(/\s+/);
    if (commandName.toLowerCase() === "clear") {
      setLines([]);
      return;
    }

    setLines((current) => [...current, `[${currentDir}] $> ${trimmed}`]);

    const terminalContext = {
      clearScreen: () => {
        setLines([]);
      },
      printLine: (text) => {
        if (typeof text === "string") {
          const splitLines = text.split("\n");
          setLines((current) => [...current, ...splitLines]);
        } else {
          setLines((current) => [...current, text]);
        }
      },
    };

    handleTerminalInput(trimmed, terminalContext);
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      runCommand(input);
      setInput("");
    }
  };

  return (
    <section
      ref={terminalRef}
      className={`terminal-window ${isDragging ? "is-dragging" : ""}`}
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
      }}
    >
      <header
        className="terminal-header"
        onMouseDown={startDragging}
        title="Drag terminal"
      >
        <div className="terminal-header-title">terminal</div>
      </header>

      <div className="terminal-body">
        <div className="terminal-output">
          {lines.map((line, index) => (
            <div className="terminal-line" key={`${index}-${line}`}>
              {line || " "}
            </div>
          ))}

          <div className="terminal-input-row">
            <span className="terminal-prompt">[{currentDir}] $&gt;</span>
            <input
              autoFocus
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={handleKeyDown}
              spellCheck={false}
              autoComplete="off"
              aria-label="Terminal input"
            />
            <span className="terminal-cursor" />
          </div>
        </div>
      </div>
    </section>
  );
}
