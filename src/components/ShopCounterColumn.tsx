import {
  Building2,
  CheckCircle2,
  IndianRupee,
  Loader2,
  Phone,
  Receipt,
  Send,
  User,
} from 'lucide-react';
import type { ProductVariant } from '../types';

interface ShopCounterColumnProps {
  activeVariant: ProductVariant;
  businessName: string;
  customerName: string;
  customerPhone: string;
  billAmount: string;
  autoPosSync: boolean;
  isSending: boolean;
  onChangeBusinessName: (value: string) => void;
  onChangeCustomerName: (value: string) => void;
  onChangeCustomerPhone: (value: string) => void;
  onChangeBillAmount: (value: string) => void;
  onToggleAutoPosSync: () => void;
  onSimulateCheckout: (e: React.FormEvent) => void;
}

export function ShopCounterColumn({
  activeVariant,
  businessName,
  customerName,
  customerPhone,
  billAmount,
  autoPosSync,
  isSending,
  onChangeBusinessName,
  onChangeCustomerName,
  onChangeCustomerPhone,
  onChangeBillAmount,
  onToggleAutoPosSync,
  onSimulateCheckout,
}: ShopCounterColumnProps) {
  const showRewardsFields = activeVariant === 'v2' || activeVariant === 'v3';
  const parsedBill = Math.max(0, Number(billAmount) || 0);
  const previewPoints = Math.floor((parsedBill * 10) / 100);

  const isFormValid =
    businessName.trim().length > 0 &&
    customerName.trim().length > 0 &&
    customerPhone.trim().length > 0 &&
    (!showRewardsFields || parsedBill > 0);

  return (
    <section className="flex flex-col rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-900 text-xs font-bold text-white">
            1
          </div>
          <h2 className="text-sm font-semibold tracking-tight text-slate-900">
            1. Shop Counter (Trigger)
          </h2>
        </div>
        <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-1 text-[11px] font-medium text-slate-600">
          <Receipt className="h-3 w-3" />
          POS / Reception
        </span>
      </div>

      <form
        onSubmit={onSimulateCheckout}
        className="flex flex-1 flex-col justify-between p-5"
      >
        <div className="space-y-4">
          <p className="text-xs leading-relaxed text-slate-500">
            Simulate a customer completing payment at the counter. Revu
            automatically dispatches a personalized WhatsApp check-in.
          </p>

          {showRewardsFields && (
            <div className="flex items-center justify-between gap-2 rounded-xl border border-emerald-200 bg-emerald-50/70 px-3 py-2">
              <div className="flex items-center gap-2">
                <CheckCircle2
                  className={`h-4 w-4 shrink-0 ${
                    autoPosSync ? 'text-emerald-600' : 'text-slate-400'
                  }`}
                />
                <span className="text-[11px] font-semibold text-emerald-950">
                  {autoPosSync
                    ? 'POS Bill Closed → Auto-Captured'
                    : 'Auto-POS Sync Paused'}
                </span>
              </div>
              <button
                type="button"
                onClick={onToggleAutoPosSync}
                aria-pressed={autoPosSync}
                className={`cursor-pointer rounded-full px-2.5 py-0.5 text-[10px] font-bold transition-colors ${
                  autoPosSync
                    ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                    : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                }`}
              >
                {autoPosSync ? 'Auto-POS Sync: ON' : 'Auto-POS Sync: OFF'}
              </button>
            </div>
          )}

          <div>
            <label
              htmlFor="business-name"
              className="mb-1.5 block text-xs font-semibold text-slate-700"
            >
              Business Name
            </label>
            <div className="relative">
              <Building2 className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="business-name"
                type="text"
                value={businessName}
                onChange={(e) => onChangeBusinessName(e.target.value)}
                placeholder="e.g. Brew & Bean Cafe"
                disabled={isSending}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pr-3 pl-9.5 text-sm font-medium text-slate-900 transition-colors placeholder:text-slate-400 focus:border-slate-900 focus:bg-white focus:outline-none disabled:opacity-60"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="customer-name"
              className="mb-1.5 block text-xs font-semibold text-slate-700"
            >
              Customer Name
            </label>
            <div className="relative">
              <User className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="customer-name"
                type="text"
                value={customerName}
                onChange={(e) => onChangeCustomerName(e.target.value)}
                placeholder="e.g. Rahul"
                disabled={isSending}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pr-3 pl-9.5 text-sm font-medium text-slate-900 transition-colors placeholder:text-slate-400 focus:border-slate-900 focus:bg-white focus:outline-none disabled:opacity-60"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="customer-phone"
              className="mb-1.5 block text-xs font-semibold text-slate-700"
            >
              Customer Phone
            </label>
            <div className="relative">
              <Phone className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="customer-phone"
                type="text"
                value={customerPhone}
                onChange={(e) => onChangeCustomerPhone(e.target.value)}
                placeholder="e.g. +91 98765 43210"
                disabled={isSending}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pr-3 pl-9.5 text-sm font-medium text-slate-900 transition-colors placeholder:text-slate-400 focus:border-slate-900 focus:bg-white focus:outline-none disabled:opacity-60"
              />
            </div>
          </div>

          {showRewardsFields && (
            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label
                  htmlFor="bill-amount"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Bill Amount (₹)
                </label>
                <span className="text-[11px] font-semibold text-emerald-700">
                  +{previewPoints} Loyalty Pts
                </span>
              </div>
              <div className="relative">
                <IndianRupee className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="bill-amount"
                  type="number"
                  min="1"
                  step="10"
                  value={billAmount}
                  onChange={(e) => onChangeBillAmount(e.target.value)}
                  placeholder="450"
                  disabled={isSending}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pr-3 pl-9.5 text-sm font-medium text-slate-900 transition-colors placeholder:text-slate-400 focus:border-slate-900 focus:bg-white focus:outline-none disabled:opacity-60"
                />
              </div>
            </div>
          )}
        </div>

        <div className="mt-6 space-y-3 border-t border-slate-100 pt-5">
          <button
            type="submit"
            disabled={!isFormValid || isSending}
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-slate-800 active:scale-[0.99] disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-600"
          >
            {isSending ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Sending WhatsApp check-in...
              </>
            ) : (
              <>
                <Send className="h-4 w-4" />
                Simulate Customer Checkout
              </>
            )}
          </button>
          <p className="text-center text-[11px] text-slate-400">
            Triggers automated WhatsApp check-in in Column 2
          </p>
        </div>
      </form>
    </section>
  );
}
