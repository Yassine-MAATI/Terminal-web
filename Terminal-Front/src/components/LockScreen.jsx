import { useEffect, useState } from "react";
import "../css/LockScreen.css";
import { Lock } from "lucide-react";

const DEFAULT_BG =
  "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=2400&q=85";

const DEFAULT_AVATAR =
  "https://i.pinimg.com/736x/c8/4d/bc/c84dbc52744182cc5613a0bf57192227.jpg";

const timeFormatter = new Intl.DateTimeFormat(undefined, {
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});

const dateFormatter = new Intl.DateTimeFormat(undefined, {
  weekday: "long",
  day: "numeric",
  month: "long",
});

export default function LockScreen({
  userName = "aziz",
  backgroundUrl = DEFAULT_BG,
  avatarUrl = DEFAULT_AVATAR,
  setloggedIn,
}) {
  const [now, setNow] = useState(() => new Date());
  const [password, setPassword] = useState("");

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  function handleSubmit(event) {
    event.preventDefault();
    if (password === "washmyballs") setloggedIn((curr) => !curr);
    setPassword("");
  }

  return (
    <main
      className="lockscreen"
      style={{ "--lockscreen-image": `url("${backgroundUrl}")` }}
    >
      <div className="lockscreen__background" />

      <section className="lockscreen__center">
        <div className="lockscreen__lock" aria-hidden="true">
          <Lock />
        </div>

        <time className="lockscreen__time">{timeFormatter.format(now)}</time>

        <div className="lockscreen__date">{dateFormatter.format(now)}</div>

        <div className="lockscreen__login">
          <div className="lockscreen__avatar-wrap">
            <img
              className="lockscreen__avatar"
              src={avatarUrl}
              alt={`${userName} avatar`}
            />
          </div>

          <div className="lockscreen__greeting">Hi, {userName}</div>

          <form onSubmit={handleSubmit}>
            <input
              className="lockscreen__password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Enter Pass"
              aria-label="Enter password"
              autoComplete="current-password"
            />
          </form>
        </div>
      </section>
    </main>
  );
}
