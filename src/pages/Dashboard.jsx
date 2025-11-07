// src/pages/Dashboard.jsx
import { useEffect, useState } from "react";
import { getCurrentUser } from "../lib/auth.js";
import { safeHTML } from "../lib/sanitize.js";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const user = getCurrentUser();
  const welcome = `Welcome back, <b>${user.fullName}</b>!`;

  const [payments, setPayments] = useState([]);

  useEffect(() => {
    const load = () => {
      const data = JSON.parse(localStorage.getItem("sp_payments") || "[]")
        .slice()
        .reverse();
      setPayments(data);
    };

    // Load once on mount
    load();

    // Update when sp_payments changes in this or another tab
    const storageHandler = (e) => {
      if (e.key === "sp_payments") {
        load();
      }
    };
    window.addEventListener("storage", storageHandler);

    // Also listen for a custom event that EmployeePortal fires
    const customHandler = () => load();
    document.addEventListener("paymentsUpdated", customHandler);

    return () => {
      window.removeEventListener("storage", storageHandler);
      document.removeEventListener("paymentsUpdated", customHandler);
    };
  }, []);

  const completedCount = payments.filter((p) => p.status === "Completed").length;
  const pendingCount = payments.filter((p) => p.status === "Pending").length;

  return (
    <div className="fixed inset-0 w-full h-full bg-gradient-to-br from-gray-900 via-[#1a1a1a] to-teal-900 overflow-auto">
      <section className="max-w-7xl mx-auto px-4 pt-28 pb-12 space-y-10">
        {/* Top Section */}
        <div className="card flex flex-col md:flex-row justify-between items-start md:items-center backdrop-blur-sm bg-[#1a1a1a]/80 p-6">
          <div>
            <h2
              className="text-2xl font-semibold mb-1 text-white"
              dangerouslySetInnerHTML={{ __html: safeHTML(welcome) }}
            />
            <p className="text-sm text-white/80">
              You're securely logged in with 2FA. All transactions are
              protected.
            </p>
          </div>
            <Link
              to="/pay"
              className="btn mt-4 md:mt-0 bg-teal-500 hover:bg-teal-400 text-white"
            >
              + Make New Payment
            </Link>
        </div>

        {/* Summary Cards */}
        <div className="grid md:grid-cols-3 gap-6 mt-8 md:mt-10">
          <div className="card p-6 backdrop-blur-sm bg-[#1a1a1a]/80 hover:bg-[#1a1a1a]/90 transition-all">
            <h3 className="text-sm font-medium text-white/70">
              Account Balance
            </h3>
            <p className="text-3xl font-semibold mt-2 text-white">$12,540.00</p>
          </div>
          <div className="card p-6 backdrop-blur-sm bg-[#1a1a1a]/80 hover:bg-[#1a1a1a]/90 transition-all">
            <h3 className="text-sm font-medium text-white/70">
              Completed Payments
            </h3>
            <p className="text-3xl font-semibold mt-2 text-teal-400">
              {completedCount}
            </p>
          </div>
          <div className="card p-6 backdrop-blur-sm bg-[#1a1a1a]/80 hover:bg-[#1a1a1a]/90 transition-all">
            <h3 className="text-sm font-medium text-white/70">
              Pending Payments
            </h3>
            <p className="text-3xl font-semibold mt-2 text-amber-400">
              {pendingCount}
            </p>
          </div>
        </div>

        {/* Payment History Table */}
        <div className="card overflow-x-auto backdrop-blur-sm bg-[#1a1a1a]/80">
          <h3 className="text-lg font-semibold mb-3 text-white">
            Recent Payments
          </h3>
          {payments.length === 0 ? (
            <p className="text-white">No payments made yet.</p>
          ) : (
            <table className="w-full border-collapse text-sm text-white">
              <thead>
                <tr className="border-b border-border/50 text-left">
                  <th className="p-2">Payment ID</th>
                  <th className="p-2">Beneficiary</th>
                  <th className="p-2">Amount</th>
                  <th className="p-2">Currency</th>
                  <th className="p-2">Reference</th>
                  <th className="p-2">Status</th>
                  <th className="p-2">Verified By</th>
                </tr>
              </thead>
              <tbody>
                {payments.map((p) => (
                  <tr
                    key={p.id}
                    className="border-t border-border/50 hover:bg-white/5"
                  >
                    <td className="p-2 font-mono text-xs">{p.id}</td>
                    <td className="p-2">{p.beneficiaryName}</td>
                    <td className="p-2">{p.amount}</td>
                    <td className="p-2">{p.currency}</td>
                    <td className="p-2">{p.reference}</td>
                    <td
                      className={`p-2 font-medium ${
                        p.status === "Completed"
                          ? "text-teal-400"
                          : "text-amber-400"
                      }`}
                    >
                      {p.status}
                    </td>
                    <td className="p-2">
                      {p.verifiedBy ? p.verifiedBy : "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </section>
    </div>
  );
}
