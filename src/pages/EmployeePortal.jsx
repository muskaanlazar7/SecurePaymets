// src/pages/EmployeePortal.jsx
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  getCurrentEmployee,
  signOutEmployee,
} from "../lib/employeeAuth.js";

export default function EmployeePortal() {
  const nav = useNavigate();
  const [employee, setEmployee] = useState(null);
  const [payments, setPayments] = useState([]);
  const [selectedIds, setSelectedIds] = useState([]);
  const [showConfirm, setShowConfirm] = useState(false);

  // 🔐 Protect route – only employees with a session can view
  useEffect(() => {
    const emp = getCurrentEmployee();
    if (!emp) {
      nav("/employee/login", { replace: true });
      return;
    }
    setEmployee(emp);

    // Load all payments created by customers
    const all = JSON.parse(localStorage.getItem("sp_payments") || "[]");

    // Show all payments that have NOT yet been verified by staff
    setPayments(all.filter((p) => !p.verifiedBy));
  }, [nav]);

  const toggleSelected = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  // When the big button is clicked
  const handleSubmitClick = () => {
    if (selectedIds.length === 0) {
      alert("Please verify at least one payment before submitting to SWIFT.");
      return;
    }
    setShowConfirm(true);
  };

  // Actual logic that "submits" to SWIFT
  const submitToSwift = () => {
    const all = JSON.parse(localStorage.getItem("sp_payments") || "[]");

    const updated = all.map((p) =>
      selectedIds.includes(p.id)
        ? {
            ...p,
            status: "Completed",
            verifiedBy: employee.fullName,
            verifiedAt: new Date().toISOString(),
          }
        : p
    );

    localStorage.setItem("sp_payments", JSON.stringify(updated));

    // notify any open customer dashboards
    document.dispatchEvent(new Event("paymentsUpdated"));

    alert(`Submitted ${selectedIds.length} payment(s) to SWIFT.`);

    // Refresh list: only show items that still aren't verified
    setPayments(updated.filter((p) => !p.verifiedBy));
    setSelectedIds([]);
    setShowConfirm(false);
  };

  const logout = () => {
    signOutEmployee();
    nav("/employee/login", { replace: true });
  };

  if (!employee) return null;

  return (
    <div className="fixed inset-0 w-full h-full bg-gradient-to-br from-gray-900 via-[#1a1a1a] to-teal-900 overflow-auto">
      <section className="max-w-6xl mx-auto px-4 pt-28 pb-12 space-y-8">
        <header className="card flex flex-col md:flex-row justify-between items-start md:items-center backdrop-blur-sm bg-[#1a1a1a]/80 p-6">
          <div>
            <h2 className="text-2xl font-semibold mb-1 text-white">
              Employee International Payments Portal
            </h2>
            <p className="text-sm text-white/80">
              Logged in as {employee.fullName} ({employee.email})
            </p>
          </div>
          <button
            onClick={logout}
            className="mt-4 md:mt-0 px-4 py-2 bg-teal-500 text-white rounded-full hover:bg-teal-400 transition-colors"
          >
            Sign out
          </button>
        </header>

        <div className="card backdrop-blur-sm bg-[#1a1a1a]/80 overflow-x-auto">
          <h3 className="text-lg font-semibold mb-3 text-white">
            Pending Payments to Verify
          </h3>
          {payments.length === 0 ? (
            <p className="text-white">No pending payments to verify.</p>
          ) : (
            <>
              <table className="w-full border-collapse text-sm text-white">
                <thead>
                  <tr className="border-b border-border/50 text-left">
                    <th className="p-2">Verify</th>
                    <th className="p-2">Payment ID</th>
                    <th className="p-2">Beneficiary</th>
                    <th className="p-2">Amount</th>
                    <th className="p-2">Currency</th>
                    <th className="p-2">Account</th>
                    <th className="p-2">SWIFT</th>
                    <th className="p-2">Reference</th>
                  </tr>
                </thead>
                <tbody>
                  {payments.map((p) => (
                    <tr
                      key={p.id}
                      className="border-t border-border/50 hover:bg-white/5"
                    >
                      <td className="p-2">
                        <input
                          type="checkbox"
                          checked={selectedIds.includes(p.id)}
                          onChange={() => toggleSelected(p.id)}
                        />
                      </td>
                      <td className="p-2 font-mono text-xs">{p.id}</td>
                      <td className="p-2">{p.beneficiaryName}</td>
                      <td className="p-2">{p.amount}</td>
                      <td className="p-2">{p.currency}</td>
                      <td className="p-2">{p.beneficiaryAccount}</td>
                      <td className="p-2">{p.beneficiarySwift}</td>
                      <td className="p-2">{p.reference}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <button
                onClick={handleSubmitClick}
                className="mt-4 px-6 py-2 bg-teal-500 text-white rounded-md hover:bg-teal-400 transition-colors"
              >
                Submit Verified Payments to SWIFT
              </button>
            </>
          )}
        </div>
      </section>

      {/* Confirmation Modal */}
      {showConfirm && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/60 z-50">
          <div className="card max-w-md w-full mx-4 bg-[#1a1a1a]/90 border border-white/20">
            <h3 className="text-lg font-semibold text-white mb-2">
              Confirm Submit to SWIFT
            </h3>
            <p className="text-sm text-white/80 mb-4">
              You are about to submit <b>{selectedIds.length}</b> verified
              payment{selectedIds.length > 1 ? "s" : ""} to the SWIFT system.
              In this demo, this will mark them as <b>Completed</b>.
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowConfirm(false)}
                className="px-4 py-2 rounded-md border border-white/30 text-white/90 hover:bg-white/5"
              >
                Cancel
              </button>
              <button
                onClick={submitToSwift}
                className="px-4 py-2 rounded-md bg-teal-500 text-white hover:bg-teal-400"
              >
                Confirm &amp; Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
