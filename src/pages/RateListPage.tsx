import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Download, Printer, Search, ShoppingBag, Tag } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';
import { PageTransition } from '../components/MotionPrimitives';

type Tier = 'retail' | 'bulk5' | 'wholesale10';

export const RateListPage: React.FC = () => {
  const { addToCart, region } = useStore();
  const [category, setCategory] = useState<string>('All');
  const [query, setQuery] = useState('');
  const [tier, setTier] = useState<Tier>('retail');

  const multiplier = tier === 'retail' ? 1 : tier === 'bulk5' ? 0.92 : 0.85;
  const qtyToAdd = tier === 'retail' ? 1 : tier === 'bulk5' ? 5 : 10;

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter(
      (p) =>
        (category === 'All' || p.category === category) &&
        (!q || p.name.toLowerCase().includes(q) || p.weight.toLowerCase().includes(q))
    );
  }, [category, query]);

  const exportCsv = () => {
    const rows = [
      ['Product Name', 'Category', 'Pack Weight', 'Retail AUD', 'Bulk 5+ AUD', 'Wholesale 10+ AUD'],
      ...items.map((p) => [
        `"${p.name}"`,
        `"${p.category}"`,
        `"${p.weight}"`,
        p.price.toFixed(2),
        (p.price * 0.92).toFixed(2),
        (p.price * 0.85).toFixed(2),
      ]),
    ];
    const blob = new Blob([rows.map((r) => r.join(',')).join('\n')], {
      type: 'text/csv;charset=utf-8;',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `aus-pure-foods-rate-list-${region.toLowerCase()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <PageTransition>
      <section className="bg-[#0B291B] text-[#FAF7F0] py-14 border-b-4 border-[#C9A46B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#DFC08A]">
              Official Price Schedule · {region} Dispatch
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold mt-2">
              Retail & Wholesale Rate List
            </h1>
            <p className="text-sm text-[#FAF7F0]/80 mt-3 max-w-xl">
              Transparent AUD pricing across all 25 stone-milled flours, grains, rice, and spices—with instant bulk tier previews for grocers & caterers.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={exportCsv}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#C9A46B] hover:bg-[#DFC08A] text-[#0B291B] text-xs font-bold uppercase tracking-wider cursor-pointer transition-colors"
            >
              <Download className="w-4 h-4" /> Download CSV
            </button>
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 text-white text-xs font-bold uppercase tracking-wider cursor-pointer transition-colors"
            >
              <Printer className="w-4 h-4" /> Print List
            </button>
          </div>
        </div>
      </section>

      <section className="py-10 bg-[#FAF7F0] min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
          {/* Controls */}
          <div className="bg-white rounded-3xl border border-[#C9A46B]/35 p-5 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 shadow-xs">
            {/* Tier Toggle */}
            <div className="inline-flex rounded-full bg-[#F3EDE0] p-1 border border-[#C9A46B]/40 self-start">
              {[
                { id: 'retail' as const, label: 'Retail (1+)' },
                { id: 'bulk5' as const, label: 'Bulk 5+ (-8%)' },
                { id: 'wholesale10' as const, label: 'Wholesale 10+ (-15%)' },
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTier(t.id)}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    tier === t.id
                      ? 'bg-[#006B38] text-white shadow-xs'
                      : 'text-[#1B241E] hover:text-[#006B38]'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="px-4 py-2.5 rounded-full bg-[#FAF7F0] border border-[#C9A46B]/45 text-xs font-bold text-[#0B291B] focus:outline-none focus:border-[#006B38]"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>

              <div className="relative flex-1 sm:w-64">
                <Search className="w-4 h-4 text-[#525E55] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Filter rate list..."
                  className="w-full pl-9 pr-4 py-2.5 rounded-full bg-[#FAF7F0] border border-[#C9A46B]/45 text-xs focus:outline-none focus:border-[#006B38]"
                />
              </div>
            </div>
          </div>

          {/* Rate Table */}
          <div className="bg-white rounded-3xl border border-[#C9A46B]/35 overflow-hidden shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#0B291B] text-[#DFC08A] text-[11px] font-bold uppercase tracking-wider">
                    <th className="py-4 px-5">#</th>
                    <th className="py-4 px-5">Product</th>
                    <th className="py-4 px-5">Category</th>
                    <th className="py-4 px-5">Pack Size</th>
                    <th className="py-4 px-5">Unit Rate (AUD)</th>
                    <th className="py-4 px-5 text-right">Quick Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F3EDE0] text-sm">
                  {items.map((p, idx) => {
                    const unitPrice = p.price * multiplier;
                    return (
                      <tr
                        key={p.id}
                        className="hover:bg-[#FAF7F0]/80 transition-colors"
                      >
                        <td className="py-3.5 px-5 text-xs font-bold text-[#525E55]">
                          {String(idx + 1).padStart(2, '0')}
                        </td>
                        <td className="py-3.5 px-5">
                          <Link
                            to={`/products/${p.slug}`}
                            className="flex items-center gap-3 group"
                          >
                            <img
                              src={p.image}
                              alt={p.name}
                              className="w-10 h-10 object-contain rounded-lg bg-[#FAF7F0] p-1 border border-[#C9A46B]/20"
                            />
                            <span className="font-serif font-bold text-[#0B291B] group-hover:text-[#006B38]">
                              {p.name}
                            </span>
                          </Link>
                        </td>
                        <td className="py-3.5 px-5">
                          <span className="px-2.5 py-1 rounded-full bg-[#006B38]/10 text-[#006B38] text-[11px] font-bold">
                            {p.category}
                          </span>
                        </td>
                        <td className="py-3.5 px-5 text-xs font-semibold text-[#525E55]">
                          {p.weight}
                        </td>
                        <td className="py-3.5 px-5">
                          <div className="flex items-center gap-2">
                            <span className="font-serif text-base font-bold text-[#006B38]">
                              ${unitPrice.toFixed(2)}
                            </span>
                            {tier !== 'retail' && (
                              <span className="text-xs line-through text-[#525E55]/60">
                                ${p.price.toFixed(2)}
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="py-3.5 px-5 text-right">
                          <button
                            onClick={() => addToCart(p, qtyToAdd)}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#006B38] hover:bg-[#00572D] text-white text-xs font-bold transition-colors cursor-pointer"
                          >
                            <ShoppingBag className="w-3.5 h-3.5" />
                            Add {qtyToAdd}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-[#F3EDE0] border border-[#C9A46B]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#0B291B]">
            <span className="inline-flex items-center gap-2 font-medium">
              <Tag className="w-4 h-4 text-[#006B38]" />
              Need container-load or pallet pricing (450T/month capacity)?
            </span>
            <Link
              to="/contact"
              className="px-5 py-2.5 rounded-full bg-[#0B291B] text-[#DFC08A] font-bold uppercase tracking-wider hover:bg-[#006B38] hover:text-white transition-colors self-start sm:self-auto"
            >
              Request Custom Trade Quote
            </Link>
          </div>
        </div>
      </section>
    </PageTransition>
  );
};
