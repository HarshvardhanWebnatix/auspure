import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Award,
  Check,
  Copy,
  Eye,
  LogIn,
  LogOut,
  Package,
  Share2,
  User,
  X,
  Save,
} from 'lucide-react';
import { useStore, type OrderRecord } from '../context/StoreContext';
import { MELBOURNE_SUBURBS, SYDNEY_SUBURBS } from '../data/content';
import { PageTransition } from '../components/MotionPrimitives';

type Tab = 'orders' | 'profile' | 'rewards';

export const AccountPage: React.FC = () => {
  const {
    profile,
    updateProfile,
    orders,
    pushToast,
    isAuthenticated,
    logout,
  } = useStore();
  const navigate = useNavigate();
  const [tab, setTab] = useState<Tab>('orders');
  const [selectedOrder, setSelectedOrder] = useState<OrderRecord | null>(null);
  const [copied, setCopied] = useState(false);

  const [form, setForm] = useState({
    name: profile.name,
    phone: profile.phone,
    address: profile.address,
    city: profile.city,
    postcode: profile.postcode,
  });

  useEffect(() => {
    setForm({
      name: profile.name,
      phone: profile.phone,
      address: profile.address,
      city: profile.city,
      postcode: profile.postcode,
    });
  }, [profile]);

  const allSuburbs = [...MELBOURNE_SUBURBS, ...SYDNEY_SUBURBS];

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile(form);
  };

  const handleCopyRef = () => {
    navigator.clipboard?.writeText(profile.referralCode);
    setCopied(true);
    pushToast(`Referral code ${profile.referralCode} copied!`);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <PageTransition>
      {/* Header */}
      <section className="bg-[#0B291B] text-[#FAF7F0] py-12 border-b-4 border-[#C9A46B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-[#006B38] border-2 border-[#DFC08A] flex items-center justify-center text-[#DFC08A] font-serif text-2xl font-bold">
              {profile.name.charAt(0)}
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#DFC08A]">
                Customer Portal · {profile.accountType || 'Home Kitchen'}
                {profile.authProvider ? ` · Via ${profile.authProvider}` : ''}
              </span>
              <h1 className="font-serif text-2xl sm:text-4xl font-bold">
                Welcome, {profile.name}
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="px-5 py-3 rounded-2xl bg-white/10 border border-[#C9A46B]/40">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#DFC08A]">
                Loyalty Balance
              </p>
              <p className="font-serif text-xl font-bold text-white">
                {profile.loyaltyPoints} Points{' '}
                <span className="text-xs font-sans font-normal text-[#DFC08A]">
                  (${(profile.loyaltyPoints * 0.05).toFixed(2)} AUD)
                </span>
              </p>
            </div>

            {isAuthenticated ? (
              <button
                type="button"
                onClick={() => {
                  logout();
                  navigate('/login');
                }}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-2xl bg-white/10 hover:bg-[#B81D24] border border-[#C9A46B]/40 text-xs font-bold text-white transition-colors cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out</span>
              </button>
            ) : (
              <Link
                to="/login"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#DFC08A] hover:bg-white text-[#0B291B] text-xs font-bold transition-colors"
              >
                <LogIn className="w-4 h-4" />
                <span>Sign In / Switch Demo</span>
              </Link>
            )}
          </div>
        </div>
      </section>

      <section className="py-12 bg-[#FAF7F0] min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          {/* Tabs */}
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'orders' as const, label: `My Orders (${orders.length})`, icon: Package },
              { id: 'profile' as const, label: 'Profile & Delivery Address', icon: User },
              { id: 'rewards' as const, label: 'Loyalty & Referral Code', icon: Award },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  tab === t.id
                    ? 'bg-[#006B38] text-white shadow-md'
                    : 'bg-white text-[#1B241E] border border-[#C9A46B]/40 hover:border-[#006B38]'
                }`}
              >
                <t.icon className="w-4 h-4" />
                {t.label}
              </button>
            ))}
          </div>

          {/* TAB 1: ORDERS */}
          {tab === 'orders' && (
            <div className="bg-white rounded-3xl border border-[#C9A46B]/35 overflow-hidden shadow-xs">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#0B291B] text-[#DFC08A] text-[11px] font-bold uppercase tracking-wider">
                      <th className="py-4 px-5">Serial No.</th>
                      <th className="py-4 px-5">Invoice ID</th>
                      <th className="py-4 px-5">Payment Status</th>
                      <th className="py-4 px-5">Delivery Status</th>
                      <th className="py-4 px-5">Price</th>
                      <th className="py-4 px-5">Order Date</th>
                      <th className="py-4 px-5 text-right">Detail View</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F3EDE0] text-sm">
                    {orders.map((o, idx) => (
                      <tr key={o.id} className="hover:bg-[#FAF7F0]/70 transition-colors">
                        <td className="py-4 px-5 text-xs font-bold text-[#525E55]">
                          {String(idx + 1).padStart(2, '0')}
                        </td>
                        <td className="py-4 px-5 font-serif font-bold text-[#0B291B]">
                          {o.id}
                        </td>
                        <td className="py-4 px-5">
                          <span
                            className={`px-3 py-1 rounded-full text-[11px] font-bold ${
                              o.paymentStatus === 'Paid'
                                ? 'bg-[#006B38]/12 text-[#006B38]'
                                : 'bg-[#C9A46B]/25 text-[#0B291B]'
                            }`}
                          >
                            {o.paymentStatus}
                          </span>
                        </td>
                        <td className="py-4 px-5">
                          <span
                            className={`px-3 py-1 rounded-full text-[11px] font-bold ${
                              o.deliveryStatus === 'Delivered'
                                ? 'bg-[#006B38] text-white'
                                : o.deliveryStatus === 'In Transit'
                                ? 'bg-[#C9A46B] text-[#0B291B]'
                                : 'bg-[#F3EDE0] text-[#0B291B]'
                            }`}
                          >
                            {o.deliveryStatus}
                          </span>
                        </td>
                        <td className="py-4 px-5 font-bold text-[#006B38]">
                          ${o.total.toFixed(2)} AUD
                        </td>
                        <td className="py-4 px-5 text-xs text-[#525E55]">{o.date}</td>
                        <td className="py-4 px-5 text-right">
                          <button
                            onClick={() => setSelectedOrder(o)}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F3EDE0] hover:bg-[#006B38] text-[#0B291B] hover:text-white text-xs font-bold transition-colors cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5" /> View
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 2: PROFILE */}
          {tab === 'profile' && (
            <form
              onSubmit={handleSaveProfile}
              className="bg-white rounded-3xl border border-[#C9A46B]/35 p-7 sm:p-9 max-w-3xl shadow-xs space-y-5"
            >
              <h2 className="font-serif text-2xl font-bold text-[#0B291B]">
                Update Profile & Delivery Address
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-[#525E55] mb-1.5">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#FAF7F0] border border-[#C9A46B]/40 text-sm focus:outline-none focus:border-[#006B38]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-[#525E55] mb-1.5">
                    Phone
                  </label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#FAF7F0] border border-[#C9A46B]/40 text-sm focus:outline-none focus:border-[#006B38]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-[#525E55] mb-1.5">
                    Street Address
                  </label>
                  <input
                    type="text"
                    value={form.address}
                    onChange={(e) => setForm({ ...form, address: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#FAF7F0] border border-[#C9A46B]/40 text-sm focus:outline-none focus:border-[#006B38]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-[#525E55] mb-1.5">
                    City
                  </label>
                  <input
                    type="text"
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#FAF7F0] border border-[#C9A46B]/40 text-sm focus:outline-none focus:border-[#006B38]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold uppercase text-[#525E55] mb-1.5">
                    Suburb / Postcode
                  </label>
                  <select
                    value={form.postcode}
                    onChange={(e) => setForm({ ...form, postcode: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#FAF7F0] border border-[#C9A46B]/40 text-sm focus:outline-none focus:border-[#006B38]"
                  >
                    {allSuburbs.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#006B38] hover:bg-[#00572D] text-white text-xs font-bold uppercase tracking-wider shadow-md transition-colors cursor-pointer"
              >
                <Save className="w-4 h-4" /> Update Profile
              </button>
            </form>
          )}

          {/* TAB 3: REWARDS & REFERRAL */}
          {tab === 'rewards' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
              <div className="p-8 rounded-3xl bg-[#0B291B] text-[#FAF7F0] border-2 border-[#C9A46B] space-y-4">
                <span className="text-xs font-bold uppercase tracking-widest text-[#DFC08A]">
                  Your Referral Code
                </span>
                <h2 className="font-serif text-2xl font-bold">
                  Share Pure Grains, Earn Loyalty Points
                </h2>
                <p className="text-sm text-[#FAF7F0]/80 leading-relaxed">
                  Share your referral code with family & friends in Melbourne or Sydney. You earn 2 loyalty points per $1 AUD spent on every order.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <div className="px-5 py-3 rounded-2xl bg-white/10 border border-[#DFC08A]/50 font-mono text-base font-bold tracking-widest text-[#DFC08A]">
                    {profile.referralCode}
                  </div>
                  <button
                    onClick={handleCopyRef}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#C9A46B] hover:bg-[#DFC08A] text-[#0B291B] text-xs font-bold uppercase tracking-wider cursor-pointer transition-colors"
                  >
                    {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    {copied ? 'Copied' : 'Copy Code'}
                  </button>
                  <button
                    onClick={handleCopyRef}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#006B38] text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
                  >
                    <Share2 className="w-4 h-4" /> Share
                  </button>
                </div>
              </div>

              <div className="p-8 rounded-3xl bg-white border border-[#C9A46B]/35 space-y-4">
                <span className="text-xs font-bold uppercase tracking-widest text-[#006B38]">
                  Loyalty Summary
                </span>
                <p className="font-serif text-4xl font-bold text-[#0B291B]">
                  {profile.loyaltyPoints} Points
                </p>
                <p className="text-sm text-[#525E55]">
                  Redeemable value: <strong className="text-[#006B38]">${(profile.loyaltyPoints * 0.05).toFixed(2)} AUD</strong> toward your next Chakki Atta or Besan order.
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Invoice Detail Modal */}
      <AnimatePresence>
        {selectedOrder && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedOrder(null)}
            className="fixed inset-0 z-50 bg-[#0B291B]/65 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#FAF7F0] rounded-3xl border-2 border-[#C9A46B] max-w-lg w-full p-7 shadow-2xl space-y-5"
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#006B38]">
                    Invoice {selectedOrder.id}
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-[#0B291B] mt-0.5">
                    Order Details
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedOrder(null)}
                  className="p-2 rounded-full bg-white border border-[#C9A46B]/40 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="text-xs text-[#525E55] space-y-1">
                <p><strong>Date:</strong> {selectedOrder.date}</p>
                <p><strong>Region:</strong> {selectedOrder.region}</p>
                <p><strong>Address:</strong> {selectedOrder.address}</p>
                <p><strong>Payment:</strong> {selectedOrder.paymentMethod} ({selectedOrder.paymentStatus})</p>
              </div>

              <div className="bg-white rounded-2xl border border-[#C9A46B]/30 divide-y divide-[#F3EDE0]">
                {selectedOrder.items.map((it) => (
                  <div key={it.name} className="p-3.5 flex items-center justify-between text-xs">
                    <div>
                      <p className="font-bold text-[#0B291B]">{it.name}</p>
                      <p className="text-[#525E55]">{it.weight} × {it.quantity}</p>
                    </div>
                    <span className="font-bold text-[#006B38]">
                      ${(it.price * it.quantity).toFixed(2)} AUD
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-[#C9A46B]/30">
                <span className="font-serif text-lg font-bold text-[#0B291B]">Total</span>
                <span className="font-serif text-2xl font-bold text-[#006B38]">
                  ${selectedOrder.total.toFixed(2)} AUD
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageTransition>
  );
};
