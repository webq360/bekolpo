"use client";

import { useState } from "react";
import { Settings, Bell, Lock, Shield, Eye, Save, Check } from "lucide-react";

export default function SellerSettingsPage() {
  const [holidayMode, setHolidayMode] = useState(false);
  const [orderEmail, setOrderEmail] = useState(true);
  const [stockSms, setStockSms] = useState(true);
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="space-y-6 max-w-3xl">
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold text-gray-900">Store Settings & Preferences</h2>
        <p className="text-xs text-gray-500">
          Manage operational mode, alerts, security passwords, and store status.
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Holiday Mode */}
        <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-2xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-gray-900">Store Holiday Mode</h3>
              <p className="text-xs text-gray-500 mt-0.5">
                Temporarily pause new customer orders when you are on vacation or unavailable.
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={holidayMode}
                onChange={(e) => setHolidayMode(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-cyan-600"></div>
            </label>
          </div>
        </div>

        {/* Notification Preferences */}
        <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-2xs space-y-4">
          <h3 className="text-sm font-bold text-gray-900">Notification Alerts</h3>

          <div className="space-y-3 text-xs">
            <label className="flex items-center justify-between p-3 rounded-2xl bg-gray-50/80 border border-gray-100 cursor-pointer">
              <div>
                <div className="font-semibold text-gray-900">Instant Email on New Orders</div>
                <div className="text-gray-400">Receive order notifications with shipping deadlines</div>
              </div>
              <input
                type="checkbox"
                checked={orderEmail}
                onChange={(e) => setOrderEmail(e.target.checked)}
                className="w-4 h-4 text-cyan-600 rounded cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between p-3 rounded-2xl bg-gray-50/80 border border-gray-100 cursor-pointer">
              <div>
                <div className="font-semibold text-gray-900">SMS Alerts for Out of Stock</div>
                <div className="text-gray-400">Receive SMS warning when critical products reach zero stock</div>
              </div>
              <input
                type="checkbox"
                checked={stockSms}
                onChange={(e) => setStockSms(e.target.checked)}
                className="w-4 h-4 text-cyan-600 rounded cursor-pointer"
              />
            </label>
          </div>
        </div>

        {/* Password & Security */}
        <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-2xs space-y-4">
          <h3 className="text-sm font-bold text-gray-900">Security & Password</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                New Password
              </label>
              <input
                type="password"
                placeholder="Leave blank to keep current"
                className="w-full px-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-xs focus:outline-none focus:border-cyan-500 focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Confirm New Password
              </label>
              <input
                type="password"
                placeholder="Repeat new password"
                className="w-full px-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-xs focus:outline-none focus:border-cyan-500 focus:bg-white"
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white font-bold text-xs shadow-md shadow-cyan-600/20 transition cursor-pointer"
          >
            {saved ? (
              <>
                <Check className="w-4 h-4 text-white" />
                <span>Saved Successfully!</span>
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                <span>Save Settings</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
