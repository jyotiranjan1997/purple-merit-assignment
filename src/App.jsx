import { useEffect, useState } from "react";
import { getLoggedInUser, login, logout, updateUser } from "./storage";
import { applyTheme } from "./theme";
import Landing from "./pages/Landing";
import AuthFlow from "./auth/AuthFlow";
import WebsitePreview from "./pages/WebsitePreview";
import Sidebar from "./components/Sidebar";
import CallNotification from "./components/CallNotification";
import Home, { ComingSoon } from "./pages/Home";
import BookingsIntro from "./pages/BookingsIntro";
import Bookings from "./pages/Bookings";
import Availability from "./pages/Availability";

// A very small "router": a few pieces of state decide what is on screen.
//   user      -> logged-in account (null = show the landing page)
//   authMode  -> "signin" / "signup" shows the auth card over the landing page
//   page      -> which dashboard page is open
//   editingWebsite -> shows "Here's your website" (after sign-up, or from the sidebar)
export default function App() {
  const [user, setUser] = useState(getLoggedInUser);
  const [authMode, setAuthMode] = useState(null);
  const [page, setPage] = useState("Home");
  const [editingWebsite, setEditingWebsite] = useState(false);

  // Whenever the user (or their theme) changes, repaint the app in their theme.
  useEffect(() => {
    applyTheme(user?.theme);
  }, [user]);

  function handleAuthDone(loggedInUser, isNewUser) {
    login(loggedInUser);
    setUser(loggedInUser);
    setAuthMode(null);
    setPage("Home");
    setEditingWebsite(isNewUser); // new creators pick their theme first
  }

  function handleLogout() {
    logout();
    setUser(null);
  }

  // Save changes for the logged-in user in localStorage and in state.
  function saveUser(changes) {
    setUser(updateUser(user.id, changes));
  }

  // ---------- Logged out ----------
  if (!user) {
    return (
      <>
        <Landing onSignIn={() => setAuthMode("signin")} onJoin={() => setAuthMode("signup")} />
        {authMode && <AuthFlow mode={authMode} onDone={handleAuthDone} onClose={() => setAuthMode(null)} />}
      </>
    );
  }

  // ---------- Website & theme ----------
  if (editingWebsite) {
    const isFirstTime = !user.themeChosen;
    return (
      <WebsitePreview
        user={user}
        onBack={isFirstTime ? null : () => setEditingWebsite(false)}
        onSave={(theme) => {
          saveUser({ theme, themeChosen: true });
          setEditingWebsite(false);
        }}
      />
    );
  }

  // ---------- Dashboard ----------
  let content;
  if (page === "Home") content = <Home user={user} />;
  else if (page === "Bookings" && !user.bookingsSetup) content = <BookingsIntro onSetup={() => setPage("Availability")} />;
  else if (page === "Bookings") content = <Bookings user={user} onManageAvailability={() => setPage("Availability")} />;
  else if (page === "Availability")
    content = (
      <Availability
        user={user}
        onBack={() => setPage("Bookings")}
        onSaved={(availability) => saveUser({ availability, bookingsSetup: true })}
      />
    );
  else content = <ComingSoon title={page} />;

  return (
    <div className="dashboard">
      <Sidebar
        user={user}
        active={page === "Availability" ? "Bookings" : page}
        onNavigate={setPage}
        onEditWebsite={() => setEditingWebsite(true)}
        onLogout={handleLogout}
      />
      <main className="main">{content}</main>
      {user.bookingsSetup && <CallNotification />}
    </div>
  );
}
