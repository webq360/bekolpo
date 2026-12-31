"use client";

import { useState } from "react";
import {
  Wallet,
  ArrowUpRight,
  Clock,
  CheckCircle2,
  Building,
  CreditCard,
  Download,
  AlertCircle,
} from "lucide-react";

interface PayoutRecord {
  id: string;
  refNo: string;
  date: string;
  amount: number;
  bank: string;
  status: "completed" | "processing";
}

const mockPayouts: PayoutRecord[] = [
  {
    id: "1",
    refNo: "PAY-2026-091",
    date: "01 Oct 2026",
    amount: 14850,
    bank: "City Bank (A/C: ****5821)",
    status: "completed",
  },
  {
    id: "2",
    refNo: "PAY-2026-084",
    date: "24 Sep 2026",
    amount: 22400,
    bank: "City Bank (A/C: ****5821)",
    status: "completed",
  },
];

export default function SellerFinancePage() {
  const [showWithdrawModal, setShowWithdrawModal] = useState(false);
  const [amount, setAmount] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const handleWithdraw = (e: React.FormEvent) => {
    e.preventDefault();
    setShowWithdrawModal(false);
    setSuccessMsg(`Withdrawal request for ৳ ${Number(amount).toLocaleString()} submitted successfully!`);
    setTimeout(() => setSuccessMsg(""), 4000);
    setAmount("");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-gray-900">Seller Finance & Payouts</h2>
          <p className="text-xs text-gray-500">
            View store balances, payout history, bank accounts, and request earnings withdrawal.
          </p>
        </div>

        <button
          onClick={() => setShowWithdrawModal(true)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white font-bold text-xs shadow-md shadow-cyan-600/20 transition cursor-pointer self-start sm:self-auto"
        >
          <ArrowUpRight className="w-4 h-4" />
          <span>Request Payout</span>
        </button>
      </div>

      {successMsg && (
        <div className="p-4 rounded-2xl bg-green-50 border border-green-200 text-green-800 text-xs font-semibold flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Balance Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-cyan-600 to-sky-700 p-6 rounded-3xl text-white shadow-md relative overflow-hidden">
          <div className="text-xs text-cyan-100 font-medium mb-1">Available for Payout</div>
          <div className="text-3xl font-extrabold">৳ 18,420.00</div>
          <p className="text-[11px] text-cyan-200 mt-2">Ready to withdraw to bank</p>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-2xs">
          <div className="text-xs text-gray-400 font-semibold mb-1">Pending Clearance</div>
          <div className="text-2xl font-bold text-gray-800">৳ 6,250.00</div>
          <p className="text-[11px] text-gray-500 mt-2">Orders in transit / delivered recently</p>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-2xs">
          <div className="text-xs text-gray-400 font-semibold mb-1">Total Lifetime Withdrawn</div>
          <div className="text-2xl font-bold text-green-600">৳ 37,250.00</div>
          <p className="text-[11px] text-gray-500 mt-2">All successfully settled payouts</p>
        </div>
      </div>

      {/* Linked Bank Account Card */}
      <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-2xs">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-bold text-gray-900">Linked Bank Account</h3>
          <span className="text-xs font-semibold text-green-700 bg-green-50 px-2.5 py-0.5 rounded-full border border-green-200">
            Verified
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-gray-50/80 border border-gray-200/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-2xl bg-cyan-100 text-cyan-800 flex items-center justify-center font-bold shrink-0">
              <Building className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-bold text-gray-900">The City Bank Limited</div>
              <div className="text-xs text-gray-500">Account No: 2041 **** **** 5821 • Dhanmondi Branch</div>
            </div>
          </div>

          <button className="text-xs font-semibold text-cyan-600 hover:text-cyan-700 self-start sm:self-auto cursor-pointer">
            Edit Details
          </button>
        </div>
      </div>

      {/* Payout History */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-2xs overflow-hidden">
        <div className="p-5 border-b border-gray-100 flex items-center justify-between">
          <h3 className="text-sm font-bold text-gray-900">Disbursement History</h3>
          <button className="text-xs text-gray-500 hover:text-cyan-700 flex items-center gap-1 font-semibold cursor-pointer">
            <Download className="w-3.5 h-3.5" />
            <span>Export Statement</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-gray-50/80 text-gray-500 font-semibold border-b border-gray-100">
              <tr>
                <th className="py-3.5 px-4">Reference No</th>
                <th className="py-3.5 px-3">Date</th>
                <th className="py-3.5 px-3">Bank Account</th>
                <th className="py-3.5 px-3">Disbursed Amount</th>
                <th className="py-3.5 px-4 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-gray-700">
              {mockPayouts.map((p) => (
                <tr key={p.id} className="hover:bg-gray-50/50 transition">
                  <td className="py-3.5 px-4 font-mono font-bold text-cyan-700">{p.refNo}</td>
                  <td className="py-3.5 px-3 text-gray-500">{p.date}</td>
                  <td className="py-3.5 px-3 text-gray-700">{p.bank}</td>
                  <td className="py-3.5 px-3 font-bold text-gray-900">৳ {p.amount.toLocaleString()}</td>
                  <td className="py-3.5 px-4 text-right">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-green-50 text-green-700 border border-green-200 text-[11px] font-semibold">
                      <CheckCircle2 className="w-3 h-3" />
                      Completed
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {showWithdrawModal && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl space-y-4 animate-in zoom-in-95 duration-150">
            <h3 className="text-base font-bold text-gray-900">Request Earnings Withdrawal</h3>
            <p className="text-xs text-gray-500">
              Available balance: <strong>৳ 18,420.00</strong>. Funds will be deposited within 24-48 business hours.
            </p>

            <form onSubmit={handleWithdraw} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Withdrawal Amount (BDT)
                </label>
                <input
                  type="number"
                  min="500"
                  max="18420"
                  required
                  placeholder="e.g. 5000"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-xs focus:outline-none focus:border-cyan-500 focus:bg-white"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowWithdrawModal(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-gray-600 hover:bg-gray-100 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white font-bold text-xs shadow-md transition cursor-pointer"
                >
                  Submit Request
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
