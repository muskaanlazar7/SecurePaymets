// src/lib/employeeAuth.js
import bcrypt from "bcryptjs";

const LS_EMPLOYEES = "sp_employees";
const LS_EMP_SESSION = "sp_emp_session";

function loadEmployees() {
  return JSON.parse(localStorage.getItem(LS_EMPLOYEES) || "[]");
}

function saveEmployees(list) {
  localStorage.setItem(LS_EMPLOYEES, JSON.stringify(list));
}

// Seed PRE-REGISTERED employees (no registration screen)
async function ensureSeeded() {
  const existing = loadEmployees();
  if (existing.length > 0) return;

  // These are your pre-registered staff users (plain passwords only used here)
  const plainEmployees = [
    {
      fullName: "John Doe",
      email: "john.doe@securebank.internal",
      password: "Employee123!",
    },
    {
      fullName: "Jane Smith",
      email: "jane.smith@securebank.internal",
      password: "Admin123!",
    },
  ];

  const seeded = [];
  for (const emp of plainEmployees) {
    const salt = await bcrypt.genSalt(12);        // 🔐 salting
    const hash = await bcrypt.hash(emp.password, salt); // 🔐 hashing
    seeded.push({
      id: crypto.randomUUID(),
      fullName: emp.fullName,
      email: emp.email,
      hash,
    });
  }
  saveEmployees(seeded);
}

// 🔹 Employee login (no registration)
export async function loginEmployee({ email, password }) {
  await ensureSeeded();

  const employees = loadEmployees();
  const found = employees.find((e) => e.email === email);
  if (!found) throw new Error("No employee account found for this email.");

  const ok = await bcrypt.compare(password, found.hash);
  if (!ok) throw new Error("Invalid credentials.");

  // Simple employee session
  localStorage.setItem(
    LS_EMP_SESSION,
    JSON.stringify({ email: found.email, ts: Date.now() })
  );
}

export function getCurrentEmployee() {
  const sess = JSON.parse(localStorage.getItem(LS_EMP_SESSION) || "null");
  if (!sess) return null;
  const employees = loadEmployees();
  return employees.find((e) => e.email === sess.email) || null;
}

export function signOutEmployee() {
  localStorage.removeItem(LS_EMP_SESSION);
}
