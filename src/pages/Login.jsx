import { useState } from "react";
import { loginUser } from "../lib/auth.js";
import { emailSchema, passwordSchema } from "../lib/validators.js";
import { useNavigate } from "react-router-dom";
import LetterGlitch from "../Components/LetterGlitch";

export default function Login() {
  const nav = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [msg, setMsg] = useState("");

  // Style for the container to center the login form
  const containerStyle = {
    position: 'relative',
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setMsg("");
    try {
      emailSchema.parse(form.email);
      
      // First try to log in, this will check if account exists
      const code = await loginUser(form);
      alert(`(Demo) Your 2FA code is: ${code}`);
      nav("/verify");
    } catch (err) {
      const nice = Array.isArray(err?.errors)
        ? err.errors.map(i => i.message).join(" • ")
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
      <h2 className="text-xl font-semibold mb-4 text-white">Login</h2>
      <form onSubmit={onSubmit} className="space-y-3">
        <label className="field text-white">Email
          <input
            className="input text-white"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
        </label>
        <label className="field text-white">Password
          <input
            className="input text-white"
            type="password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
          />
        </label>
        <button className="btn w-full mt-2 text-white bg-teal-500 hover:bg-teal-400">Continue</button>
        {msg && <p className="hint mt-2 text-white">{msg}</p>}
      </form>
      <p className="hint mt-3 text-white">A mock 2FA step completes the login.</p>
    </section>
      </div>
    </div>
  );
}
