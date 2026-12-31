"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Store, Camera, Save, MapPin, Phone, Mail, Globe, Check } from "lucide-react";

export default function StoreProfilePage() {
  const [shopName, setShopName] = useState("My Seller Store");
  const [tagline, setTagline] = useState("Original Gadgets & Fashion Boutique");
  const [description, setDescription] = useState(
    "We provide 100% authentic products with official warranty and fast nationwide shipping."
  );
  const [phone, setPhone] = useState("+880 1712-345678");
  const [email, setEmail] = useState("seller@bekolpo.com");
  const [address, setAddress] = useState("House 14, Road 5, Dhanmondi, Dhaka");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("bekolpo_seller_registered");
      if (stored) {
        try {
          const acc = JSON.parse(stored);
          if (acc.shopName) setShopName(acc.shopName);
          if (acc.email) setEmail(acc.email);
          if (acc.phone) setPhone(acc.phone);
        } catch {
          // ignore
        }
      }
    }
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold text-gray-900">Store Profile & Branding</h2>
        <p className="text-xs text-gray-500">
          Customize your storefront appearance, logo, contact details, and customer bio.
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Cover & Logo Card */}
        <div className="bg-white rounded-3xl border border-gray-100 shadow-2xs overflow-hidden">
          {/* Cover Banner */}
          <div className="relative h-44 sm:h-52 bg-gradient-to-r from-cyan-600 via-sky-500 to-blue-600 flex items-center justify-center text-white">
            <button
              type="button"
              className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-black/40 hover:bg-black/60 text-white text-xs backdrop-blur font-medium transition cursor-pointer"
            >
              <Camera className="w-4 h-4" />
              <span>Change Cover</span>
            </button>
          </div>

          {/* Logo & Basic Header */}
          <div className="px-6 pb-6 pt-0 relative flex flex-col sm:flex-row items-center sm:items-end justify-between gap-4 -mt-12">
            <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
              <div className="relative w-24 h-24 rounded-2xl bg-white p-1 shadow-md border border-gray-100 flex items-center justify-center shrink-0 overflow-hidden">
                <div className="w-full h-full rounded-xl bg-cyan-600 text-white flex items-center justify-center text-2xl font-bold">
                  {shopName.charAt(0).toUpperCase()}
                </div>
                <button
                  type="button"
                  className="absolute bottom-1 right-1 p-1.5 rounded-lg bg-gray-900/80 text-white hover:bg-gray-900 transition"
                  title="Upload Logo"
                >
                  <Camera className="w-3.5 h-3.5" />
                </button>
              </div>

              <div>
                <h3 className="text-lg font-bold text-gray-900">{shopName}</h3>
                <p className="text-xs text-gray-500">{tagline}</p>
              </div>
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white font-bold text-xs shadow-md shadow-cyan-600/20 transition cursor-pointer"
            >
              {saved ? (
                <>
                  <Check className="w-4 h-4 text-white" />
                  <span>Saved!</span>
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  <span>Save Changes</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Profile Form Details */}
        <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-2xs space-y-4">
          <h4 className="text-sm font-bold text-gray-900">Store Information</h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Store Name
              </label>
              <input
                type="text"
                value={shopName}
                onChange={(e) => setShopName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-xs focus:outline-none focus:border-cyan-500 focus:bg-white transition"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Tagline / Slogan
              </label>
              <input
                type="text"
                value={tagline}
                onChange={(e) => setTagline(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-xs focus:outline-none focus:border-cyan-500 focus:bg-white transition"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              Store Description / About Us
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-xs focus:outline-none focus:border-cyan-500 focus:bg-white transition resize-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1 flex items-center gap-1">
                <Phone className="w-3.5 h-3.5 text-gray-400" />
                <span>Contact Phone</span>
              </label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-xs focus:outline-none focus:border-cyan-500 focus:bg-white transition"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1 flex items-center gap-1">
                <Mail className="w-3.5 h-3.5 text-gray-400" />
                <span>Store Email</span>
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-xs focus:outline-none focus:border-cyan-500 focus:bg-white transition"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-gray-400" />
                <span>Store Address</span>
              </label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-xs focus:outline-none focus:border-cyan-500 focus:bg-white transition"
              />
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
