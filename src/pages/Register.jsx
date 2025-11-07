import { useState } from "react";
import { registerUser } from "../lib/auth.js";
import { fullNameSchema, emailSchema, passwordSchema } from "../lib/validators.js";

export default function Register() {
  const [form, setForm] = useState({ fullName:"", email:"", password:"" });
  const [msg, setMsg] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      fullNameSchema.parse(form.fullName);
      emailSchema.parse(form.email);
      passwordSchema.parse(form.password);
      await registerUser(form);
      setMsg("Account created. You can login now.");
      setForm({ fullName:"", email:"", password:"" });
    } catch (err) {
      setMsg(err.errors?.[0]?.message || err.message);
    }
  };

  return (
    <div className="fixed inset-0 w-full h-full bg-gradient-to-br from-gray-900 via-[#1a1a1a] to-teal-900">
      <div className="absolute inset-0 flex items-center justify-center px-4">
        <section className="card w-full max-w-lg backdrop-blur-sm bg-[#1a1a1a]/80">
          <h2 className="text-xl font-semibold mb-4 text-white">Create account</h2>
          <form onSubmit={onSubmit} className="space-y-3">
            <label className="field text-white">Full name
              <input className="input text-white" value={form.fullName}
                     onChange={e=>setForm({...form, fullName:e.target.value})} required />
            </label>
            <label className="field text-white">Email
              <input className="input text-white" type="email" value={form.email}
                     onChange={e=>setForm({...form, email:e.target.value})} required />
            </label>
            <label className="field text-white">Password
              <input className="input text-white" type="password" value={form.password}
                     onChange={e=>setForm({...form, password:e.target.value})} required />
            </label>
            <button className="btn w-full mt-2 bg-teal-500 hover:bg-teal-400 text-white">Register</button>
            {msg && <p className="hint mt-2 text-white">{msg}</p>}
          </form>
          <ul className="list-disc pl-5 mt-4 text-white text-sm space-y-1">
            <li>Passwords are <b>salted & hashed</b> with bcryptjs (demo).</li>
            <li>Strict Regex whitelists via zod validators.</li>
          </ul>
        </section>
      </div>
    </div>
  );
}
