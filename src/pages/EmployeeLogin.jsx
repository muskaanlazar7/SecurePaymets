// src/pages/EmployeeLogin.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginEmployee } from "../lib/employeeAuth.js";
import { emailSchema, passwordSchema } from "../lib/validators.js";
import LetterGlitch from "../Components/LetterGlitch";

export default function EmployeeLogin() {
  const nav = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [msg, setMsg] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    setMsg("");
    try {
      // ✅ Whitelist employee input using your existing Zod + RegEx schemas
      emailSchema.parse(form.email);
      passwordSchema.parse(form.password);

      await loginEmployee(form);
      // No 2FA for staff needed in spec, go straight to portal
      nav("/employee/dashboard");
    } catch (err) {
      const nice = Array.isArray(err?.errors)
        ? err.errors.map((i) => i.message).join(" • ")
        : err?.message || "Something went wrong";
      setMsg(nice);
    }
  };

  return (
    <div className="fixed inset-0 w-full h-full">
      <LetterGlitch
        glitchSpeed={50}
        centerVignette={true}
        outerVignette={false}
        smooth={true}
      />
      <div className="absolute inset-0 flex items-center justify-center px-4">
        <section className="card w-full max-w-md backdrop-blur-sm bg-[#1a1a1a]/80 text-white">
          <h2 className="text-xl font-semibold mb-1 text-white">Employee Login</h2>
          <p className="text-xs text-white/70 mb-4">
            This portal is restricted to pre-registered bank staff only.
          </p>
          <form onSubmit={onSubmit} className="space-y-3">
            <label className="field text-white">
              Work Email
              <input
                className="input text-white"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
                autoComplete="off"
              />
            </label>
            <label className="field text-white">
              Password
              <input
                className="input text-white"
                type="password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                required
                autoComplete="off"
              />
            </label>
            <button className="btn w-full mt-2 text-white bg-teal-500 hover:bg-teal-400">
              Login
            </button>
            {msg && <p className="hint mt-2 text-white">{msg}</p>}
          </form>
        </section>
      </div>
    </div>
  );
}
