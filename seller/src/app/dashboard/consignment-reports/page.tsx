"use client";

import { PieChart, Download, Calendar, BarChart3, TrendingUp } from "lucide-react";

export default function ConsignmentReportsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-gray-900">Consignment Analytics & Reconciliation</h2>
          <p className="text-xs text-gray-500">
            Audit inventory movement, storage fees, damaged units, and settlement statements.
          </p>
        </div>

        <button className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-gray-200 text-xs font-semibold text-gray-700 hover:bg-gray-50 transition cursor-pointer self-start sm:self-auto">
          <Download className="w-4 h-4 text-gray-500" />
          <span>Download PDF Report</span>
        </button>
      </div>

      {/* Report Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-2xs">
          <div className="text-xs text-gray-400 font-semibold mb-1">Turnover Velocity</div>
          <div className="text-2xl font-bold text-gray-900">22.4 Days</div>
          <div className="text-[11px] text-green-600 font-semibold mt-1">Faster than category average</div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-2xs">
          <div className="text-xs text-gray-400 font-semibold mb-1">Total Consigned Sales</div>
          <div className="text-2xl font-bold text-cyan-700">৳ 98,400</div>
          <div className="text-[11px] text-gray-500 mt-1">Last 30 billing days</div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-2xs">
          <div className="text-xs text-gray-400 font-semibold mb-1">Hub Storage Fee</div>
          <div className="text-2xl font-bold text-gray-900">৳ 0.00 (Free)</div>
          <div className="text-[11px] text-green-600 font-semibold mt-1">First 45 days free storage</div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-2xs">
          <div className="text-xs text-gray-400 font-semibold mb-1">Shrinkage / Damage</div>
          <div className="text-2xl font-bold text-gray-900">0 Units</div>
          <div className="text-[11px] text-gray-400 mt-1">100% insured by Bekolpo</div>
        </div>
      </div>

      {/* Monthly Statement Breakdown */}
      <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-2xs space-y-4">
        <h3 className="text-sm font-bold text-gray-900">Monthly Fulfillment Statements</h3>
        <div className="divide-y divide-gray-100 text-xs">
          <div className="py-3.5 flex items-center justify-between">
            <div>
              <div className="font-bold text-gray-900">September 2026 Consignment Settlement</div>
              <div className="text-[11px] text-gray-400">98 units dispatched • Settle ID: CNS-2026-09</div>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-bold text-gray-900">৳ 98,400.00</span>
              <button className="text-cyan-600 font-semibold hover:underline">Download CSV</button>
            </div>
          </div>

          <div className="py-3.5 flex items-center justify-between">
            <div>
              <div className="font-bold text-gray-900">August 2026 Consignment Settlement</div>
              <div className="text-[11px] text-gray-400">114 units dispatched • Settle ID: CNS-2026-08</div>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-bold text-gray-900">৳ 121,500.00</span>
              <button className="text-cyan-600 font-semibold hover:underline">Download CSV</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
