// Everything is saved in the browser's localStorage under two keys:
//   creators_users    -> list of all accounts
//   creators_session  -> id of the logged-in account
const USERS_KEY = "creators_users";
const SESSION_KEY = "creators_session";

// A demo account so "existing account" and "username taken" can be tried right away.
const demoUser = {
  id: "demo",
  email: "aanya@example.com",
  phone: "",
  password: "password123",
  firstName: "Aanya",
  lastName: "Kapoor",
  username: "aanya",
  photo: "",
  theme: { color: "#111111", font: "Inter" },
  themeChosen: true,
  bookingsSetup: true,
};

export function getUsers() {
  const saved = localStorage.getItem(USERS_KEY);
  if (!saved) {
    localStorage.setItem(USERS_KEY, JSON.stringify([demoUser]));
    return [demoUser];
  }
  return JSON.parse(saved);
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function findUserByEmail(email) {
  return getUsers().find((u) => u.email && u.email === email.toLowerCase());
}

export function findUserByPhone(phone) {
  return getUsers().find((u) => u.phone && u.phone === phone);
}

export function isUsernameTaken(username) {
  return getUsers().some((u) => u.username === username.toLowerCase());
}

export function createUser(details) {
  const user = {
    id: String(Date.now()),
    theme: { color: "#111111", font: "Inter" },
    bookingsSetup: false,
    ...details,
  };
  saveUsers([...getUsers(), user]);
  return user;
}

// Merge `changes` into the saved user and return the updated user.
export function updateUser(id, changes) {
  const users = getUsers().map((u) => (u.id === id ? { ...u, ...changes } : u));
  saveUsers(users);
  return users.find((u) => u.id === id);
}

export function login(user) {
  localStorage.setItem(SESSION_KEY, user.id);
}

export function logout() {
  localStorage.removeItem(SESSION_KEY);
}

export function getLoggedInUser() {
  const id = localStorage.getItem(SESSION_KEY);
  return getUsers().find((u) => u.id === id) || null;
}
