export default function Success() {
  const tx = JSON.parse(sessionStorage.getItem("sp_last_tx") || "null");

  return (
    <>
      {/* ✅ Full-page gradient background */}
      <div className="fixed inset-0 -z-10 bg-gradient-to-br from-gray-900 via-[#1a1a1a] to-teal-900" />

      {/* ✅ Centered layout */}
      <main className="fixed inset-0 grid place-items-center px-4 pt-24 pb-12 overflow-hidden">
        <section
          className="w-full max-w-3xl rounded-lg border border-white/10
                     bg-[#111a2b]/80 backdrop-blur-md p-8 shadow-lg text-center"
        >
          {tx ? (
            <>
              <h2 className="text-2xl font-semibold text-white mb-6">
                Payment Submitted ✅
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-white/90 justify-center">
                <p><b className="text-white">Reference:</b> {tx.reference || "—"}</p>
                <p><b className="text-white">Beneficiary:</b> {tx.beneficiaryName}</p>
                <p><b className="text-white">Account:</b> {tx.beneficiaryAccount}</p>
                <p><b className="text-white">SWIFT/BIC:</b> {tx.beneficiarySwift}</p>
                <p><b className="text-white">Amount:</b> {tx.currency} {tx.amount}</p>
                <p><b className="text-white">Tracking ID:</b> {tx.id}</p>
              </div>

              <p className="text-xs text-[#9fb3c8] mt-4">
                Keep this tracking ID for your records.
              </p>
            </>
          ) : (
            <h3 className="text-white">No transaction found.</h3>
          )}
        </section>
      </main>
    </>
  );
}
