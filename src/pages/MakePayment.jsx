import { useState } from "react";
import {
  amountSchema,
  currencySchema,
  swiftSchema,
  accountSchema,
  nameSchema,
  referenceSchema,
} from "../lib/validators.js";
import { useNavigate } from "react-router-dom";
import { nanoid } from "nanoid";

export default function MakePayment() {
  const nav = useNavigate();
  const [form, setForm] = useState({
    beneficiaryName: "",
    beneficiaryAccount: "",
    beneficiarySwift: "",
    currency: "USD",
    amount: "",
    reference: "",
  });
  const [msg, setMsg] = useState("");

  const onSubmit = (e) => {
    e.preventDefault();
    try {
      nameSchema.parse(form.beneficiaryName);
      accountSchema.parse(form.beneficiaryAccount);
      swiftSchema.parse(form.beneficiarySwift);
      currencySchema.parse(form.currency);
      amountSchema.parse(form.amount);
      referenceSchema.parse(form.reference);

      const tx = {
        id: nanoid(10),
        ...form,
        amount: Number(form.amount).toFixed(2),
        status: "Pending",
        date: new Date().toLocaleString(),
      };

      const history = JSON.parse(localStorage.getItem("sp_payments") || "[]");
      history.push(tx);
      localStorage.setItem("sp_payments", JSON.stringify(history));

      sessionStorage.setItem("sp_last_tx", JSON.stringify(tx));

      const code = String(Math.floor(100000 + Math.random() * 900000));
      alert(`(Demo) Your payment verification code is: ${code}`);
      sessionStorage.setItem("sp_current_2fa", code);

      nav("/verify");
    } catch (err) {
      const nice = Array.isArray(err?.errors)
        ? err.errors.map((i) => i.message).join(" • ")
        : err?.message || "Validation failed";
      setMsg(nice);
    }
  };

  return (
    <>
      {/* ✅ Full-page gradient background */}
      <div className="fixed inset-0 -z-10 bg-gradient-to-br from-gray-900 via-[#1a1a1a] to-teal-900" />

      {/* Main content */}
      <main className="fixed inset-0 grid place-items-center p-4 overflow-hidden">
        <section className="w-full max-w-3xl rounded-lg border border-white/10 
                           bg-[#111a2b]/80 backdrop-blur-md p-8 shadow-lg">
          <h2 className="text-2xl font-semibold text-white mb-6 text-center">
            Make International Payment
          </h2>

          <form
            onSubmit={onSubmit}
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            <label className="text-sm text-white/90 flex flex-col">
              Beneficiary Name
              <input
                className="mt-1 rounded-md border border-white/10 bg-[#0b1220] text-white 
                           px-3 py-2 focus:ring-2 focus:ring-teal-500 outline-none"
                value={form.beneficiaryName}
                onChange={(e) =>
                  setForm({ ...form, beneficiaryName: e.target.value })
                }
                required
              />
            </label>

            <label className="text-sm text-white/90 flex flex-col">
              Beneficiary Account
              <input
                className="mt-1 rounded-md border border-white/10 bg-[#0b1220] text-white 
                           px-3 py-2 focus:ring-2 focus:ring-teal-500 outline-none"
                value={form.beneficiaryAccount}
                onChange={(e) =>
                  setForm({ ...form, beneficiaryAccount: e.target.value })
                }
                required
              />
            </label>

            <label className="text-sm text-white/90 flex flex-col">
              SWIFT / BIC
              <input
                className="mt-1 rounded-md border border-white/10 bg-[#0b1220] text-white 
                           px-3 py-2 focus:ring-2 focus:ring-teal-500 outline-none"
                value={form.beneficiarySwift}
                onChange={(e) =>
                  setForm({
                    ...form,
                    beneficiarySwift: e.target.value.toUpperCase(),
                  })
                }
                placeholder="AAAA BB CC DDD"
                required
              />
            </label>

            <label className="text-sm text-white/90 flex flex-col">
              Currency
              <select
                className="mt-1 rounded-md border border-white/10 bg-[#0b1220] text-white 
                           px-3 py-2 focus:ring-2 focus:ring-teal-500 outline-none"
                value={form.currency}
                onChange={(e) => setForm({ ...form, currency: e.target.value })}
              >
                {["USD", "EUR", "GBP", "ZAR", "JPY", "CNY", "INR", "AED"].map(
                  (c) => (
                    <option key={c}>{c}</option>
                  )
                )}
              </select>
            </label>

            <label className="text-sm text-white/90 flex flex-col">
              Amount
              <input
                className="mt-1 rounded-md border border-white/10 bg-[#0b1220] text-white 
                           px-3 py-2 focus:ring-2 focus:ring-teal-500 outline-none"
                inputMode="decimal"
                value={form.amount}
                onChange={(e) => setForm({ ...form, amount: e.target.value })}
                placeholder="1234.56"
                required
              />
            </label>

            <label className="text-sm text-white/90 flex flex-col">
              Payment Reference
              <input
                className="mt-1 rounded-md border border-white/10 bg-[#0b1220] text-white 
                           px-3 py-2 focus:ring-2 focus:ring-teal-500 outline-none"
                value={form.reference}
                onChange={(e) => setForm({ ...form, reference: e.target.value })}
                placeholder="Invoice 4567"
              />
            </label>

            <div className="md:col-span-2 flex items-center gap-3 mt-4">
              <button
                className="flex-1 bg-teal-500 text-black font-semibold rounded-md 
                           py-2 hover:bg-teal-400 transition-colors"
              >
                Continue (2FA)
              </button>
              {msg && <p className="text-red-400 text-sm">{msg}</p>}
            </div>
          </form>

          <p className="text-xs text-[#9fb3c8] mt-4 text-center">
            Frontend mock only — no real money is moved.
          </p>
        </section>
      </main>
    </>
  );
}
