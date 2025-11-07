import bcrypt from "bcryptjs";

const LS_USERS = "sp_users";
const LS_SESSION = "sp_session";
let pending2fa = null;

export function loadUsers() {
  return JSON.parse(localStorage.getItem(LS_USERS) || "[]");
}
function saveUsers(users) {
  localStorage.setItem(LS_USERS, JSON.stringify(users));
}

export async function registerUser({ fullName, email, password }) {
  const salt = await bcrypt.genSalt(12);
  const hash = await bcrypt.hash(password, salt);
  const users = loadUsers();
  if (users.some((u) => u.email === email))
    throw new Error("Email already registered.");
  users.push({ id: crypto.randomUUID(), fullName, email, hash });
  saveUsers(users);
}

export async function loginUser({ email, password }) {
  const users = loadUsers();
  const found = users.find((u) => u.email === email);

  // 👇 friendlier message if no account yet
  if (!found)
    throw new Error(
      "No account found for this email. Please create an account first."
    );

  const ok = await bcrypt.compare(password, found.hash);
  if (!ok) throw new Error("Invalid credentials."); // wrong password

  // mock 2FA
  pending2fa = String(Math.floor(100000 + Math.random() * 900000));

  // store both the target user and the 2FA code in sessionStorage
  sessionStorage.setItem(
    "sp_2fa_target",
    JSON.stringify({ email: found.email })
  );
  sessionStorage.setItem("sp_2fa_code", pending2fa);

  return pending2fa;
}

export function verify2fa(code) {
  const target = JSON.parse(sessionStorage.getItem("sp_2fa_target") || "null");
  const storedCode = sessionStorage.getItem("sp_2fa_code") || null;

  if (!target || !storedCode) {
    throw new Error("Session expired.");
  }

  if (code !== storedCode) {
    throw new Error("Incorrect code.");
  }

  localStorage.setItem(
    LS_SESSION,
    JSON.stringify({ email: target.email, ts: Date.now() })
  );

  // clear 2FA state
  pending2fa = null;
  sessionStorage.removeItem("sp_2fa_target");
  sessionStorage.removeItem("sp_2fa_code");

  document.dispatchEvent(new Event("login"));
}

export function getCurrentUser() {
  const sess = JSON.parse(localStorage.getItem(LS_SESSION) || "null");
  if (!sess) return null;
  const users = loadUsers();
  return users.find((u) => u.email === sess.email) || null;
}

export function signOut() {
  localStorage.removeItem(LS_SESSION);
}
