import { useState } from "react";
import { verify2fa } from "../lib/auth.js";
import { useNavigate } from "react-router-dom";

export default function Verify2FA() {
  const [code, setCode] = useState("");
  const [msg, setMsg] = useState("");
  const nav = useNavigate();

  const onSubmit = (e) => {
    e.preventDefault();
    try {
      if (!/^\d{6}$/.test(code)) throw new Error("Enter the 6-digit code.");

      const hasPendingPayment = sessionStorage.getItem("sp_last_tx");
      if (hasPendingPayment) {
        // 🔐 Payment 2FA flow
        const savedCode = sessionStorage.getItem("sp_current_2fa");
        if (!savedCode || code !== savedCode) {
          throw new Error("Incorrect code.");
        }

        // Do NOT mark as completed here – still pending until staff verifies
        sessionStorage.removeItem("sp_current_2fa");
        nav("/success");
      } else {
        // 🔐 Login 2FA flow
        verify2fa(code);
        nav("/dashboard");
      }
    } catch (err) {
      setMsg(err.message);
    }
  };

  return (
    <div className="fixed inset-0 w-full h-full bg-gradient-to-br from-gray-900 via-[#1a1a1a] to-teal-900">
      <div className="absolute inset-0 flex items-center justify-center px-4">
        <section className="card w-full max-w-sm backdrop-blur-sm bg-[#1a1a1a]/80">
          <h2 className="text-xl font-semibold mb-4 text-white">
            Two-Factor Verification
          </h2>
          <form onSubmit={onSubmit} className="space-y-3">
            <label className="field text-white">
              Code
              <input
                className="input text-white"
                inputMode="numeric"
                maxLength={6}
                value={code}
                onChange={(e) =>
                  setCode(e.target.value.replace(/\D/g, ""))
                }
              />
            </label>
            <button className="btn w-full bg-teal-500 hover:bg-teal-400 text-white">
              Verify
            </button>
            {msg && <p className="hint mt-2 text-white">{msg}</p>}
          </form>
          <p className="hint mt-3 text-white">
            In production this code would be sent via email/SMS.
          </p>
        </section>
      </div>
    </div>
  );
}
