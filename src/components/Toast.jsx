import { useEffect } from "react";

// Small message at the bottom of the screen that hides itself after 3 seconds.
export default function Toast({ text, onDone }) {
  useEffect(() => {
    const timer = setTimeout(onDone, 3000);
    return () => clearTimeout(timer);
  }, [text]); // restart the timer only when the message changes

  return <div className="toast">✓ {text}</div>;
}
