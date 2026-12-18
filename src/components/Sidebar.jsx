const menu = [
  { title: "Overview", items: ["Home", "Bookings", "Messages", "Analytics"] },
  { title: "Main", items: ["Brands & Work", "DM Automation", "Scheduling Posts"] },
  { title: "More", items: ["Wallet & Earnings", "Learn & Earn"] },
];

export default function Sidebar({ user, active, onNavigate, onEditWebsite, onLogout }) {
  return (
    <aside className="sidebar">
      <div className="logo"><span className="logo-box" /> Creators.app</div>

      <p className="side-label">Your website</p>
      <button className="site-pill" onClick={onEditWebsite} title="Customize your website & theme">
        <Avatar user={user} />
        <span className="grow ellipsis">creators.app/{user.username}</span>
        <span className="muted">›</span>
      </button>

      {menu.map((group) => (
        <div key={group.title}>
          <p className="side-label">{group.title}</p>
          {group.items.map((item) => (
            <button key={item} className={item === active ? "side-item active" : "side-item"} onClick={() => onNavigate(item)}>
              {item}
              {item === "Brands & Work" && <span className="badge">3</span>}
            </button>
          ))}
        </div>
      ))}

      <div className="side-user">
        <Avatar user={user} />
        <div className="grow">
          <b>{user.firstName} {user.lastName}</b>
          <p className="muted tiny ellipsis">{user.email || `+91 ${user.phone}`}</p>
        </div>
        <button className="link tiny muted" onClick={onLogout}>Log out</button>
      </div>
    </aside>
  );
}

export function Avatar({ user }) {
  return user.photo
    ? <img className="avatar small" src={user.photo} alt="" />
    : <span className="avatar small">{user.firstName[0]}{user.lastName[0]}</span>;
}
