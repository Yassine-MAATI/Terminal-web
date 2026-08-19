# Kitty-inspired terminal UI

This is a small starting point for the React/Vite terminal project.

## Included

- Full-screen desktop background
- Dark translucent Kitty-inspired terminal window
- JetBrains Mono
- Mouse dragging implemented with native mouse events
- `$>` prompt
- Welcome screen
- `help` command
- `clear` command
- Unknown-command response

## Run

Use the existing project dependencies and run:

```bash
npm run dev
```

## Important

This version deliberately does NOT use xterm.js, FitAddon, a command parser library, or a drag/resize library.

The terminal behavior here is only a temporary UI prototype. Later, xterm.js can take over terminal rendering/input behavior.

## Dragging

The terminal header is draggable.

The implementation uses:

- `mousedown`
- `mousemove`
- `mouseup`

No external dragging library is used.

## Suggested next steps

1. Make the terminal draggable exactly how you want it.
2. Add resizing with native pointer/mouse events.
3. Add keyboard shortcuts.
4. Integrate xterm.js.
5. Integrate FitAddon for terminal resizing.
6. Move command/filesystem logic into the project's MVC structure.
