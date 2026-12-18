import { useEffect, useState } from "react";
import Modal from "./Modal";

// C51 / C50 — "Your call is coming up" pop-up, shown on any dashboard page.
// For the demo it appears 4 seconds after you open the dashboard.
export default function CallNotification() {
  const [visible, setVisible] = useState(false);
  const [lobbyOpen, setLobbyOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 4000);
    return () => clearTimeout(timer);
  }, []);

  function remindLater() {
    setVisible(false);
    setTimeout(() => setVisible(true), 10000); // "5 min" shortened to 10 seconds for the demo
  }

  return (
    <>
      {visible && (
        <div className="notification">
          <span className="avatar small">K</span>
          <div className="grow">
            <span className="caps tiny">Starts in 10 min</span>
            <b className="block">Your call with Kabir is coming up</b>
            <span className="muted tiny">Kabir Singh · Video · 30 min</span>
            <div className="row" style={{ marginTop: 10 }}>
              <button className="btn outline small" onClick={remindLater}>Remind me in 5 min</button>
              <button className="btn primary small" onClick={() => { setVisible(false); setLobbyOpen(true); }}>🎥 Open lobby</button>
            </div>
          </div>
          <button className="icon-btn" onClick={() => setVisible(false)}>✕</button>
        </div>
      )}

      {lobbyOpen && (
        <Modal title="Call lobby" subtitle="Kabir Singh · Video · 30 min · ₹1,500" onClose={() => setLobbyOpen(false)} width={420}>
          <div className="lobby-video">Camera preview</div>
          <p className="muted small">Kabir hasn't joined yet. You can join up to 10 minutes before the call.</p>
          <div className="modal-footer">
            <button className="btn outline" onClick={() => setLobbyOpen(false)}>Leave</button>
            <button className="btn primary" onClick={() => setLobbyOpen(false)}>Join now</button>
          </div>
        </Modal>
      )}
    </>
  );
}
