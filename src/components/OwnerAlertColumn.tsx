import { useState } from 'react';
import {
  Activity,
  Award,
  BellRing,
  CheckCircle2,
  Gift,
  MessageCircle,
  Package,
  PhoneCall,
  Send,
  ShieldAlert,
} from 'lucide-react';
import type { OwnerLogEntry, ProductVariant } from '../types';

interface OwnerAlertColumnProps {
  activeVariant: ProductVariant;
  customerName: string;
  customerPhone: string;
  totalVisits: number;
  loyaltyPoints: number;
  logs: OwnerLogEntry[];
  onToggleResolved: (entryId: string) => void;
  onRedeemReward: () => void;
  onSendOwnerReply: (message: string) => void;
}

export function OwnerAlertColumn({
  activeVariant,
  customerName,
  customerPhone,
  totalVisits,
  loyaltyPoints,
  logs,
  onToggleResolved,
  onRedeemReward,
  onSendOwnerReply,
}: OwnerAlertColumnProps) {
  const [callingId, setCallingId] = useState<string | null>(null);
  const [ownerReplyDraft, setOwnerReplyDraft] = useState('');

  const showLoyaltyCard = activeVariant === 'v2' || activeVariant === 'v3';
  const showOwnerReplyBox = activeVariant === 'v3';

  const handleCallCustomer = (entryId: string) => {
    setCallingId(entryId);
    window.setTimeout(() => {
      setCallingId((current) => (current === entryId ? null : current));
    }, 2500);
  };

  const handleOwnerReplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = ownerReplyDraft.trim();
    if (!trimmed) return;
    onSendOwnerReply(trimmed);
    setOwnerReplyDraft('');
  };

  return (
    <section className="flex flex-col rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-600 text-xs font-bold text-white">
            3
          </div>
          <h2 className="text-sm font-semibold tracking-tight text-slate-900">
            3. Owner&apos;s Alert &amp; Live Log
          </h2>
        </div>
        <span className="inline-flex items-center gap-1 rounded-md bg-amber-50 px-2 py-1 text-[11px] font-medium text-amber-700">
          <BellRing className="h-3 w-3" />
          Private Feed
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between gap-4 p-5">
        <div className="space-y-3">
          {/* V2 & V3 Customer Loyalty & Memory Card */}
          {showLoyaltyCard && (
            <div className="rounded-xl border border-slate-200 bg-slate-900 p-4 text-white shadow-xs">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wide text-emerald-400 uppercase">
                    <Award className="h-3.5 w-3.5" />
                    Customer Loyalty &amp; Memory
                  </div>
                  <p className="mt-1 truncate text-sm font-bold text-white">
                    {customerName.trim() || 'Guest'}
                  </p>
                  <p className="truncate text-xs text-slate-300">
                    {customerPhone.trim() || 'No phone'}
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-[11px] font-medium text-slate-400">
                    Total Visits
                  </p>
                  <p className="text-base font-bold text-white">
                    {totalVisits}
                  </p>
                </div>
              </div>

              <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800 pt-3">
                <div>
                  <p className="text-[10px] font-medium tracking-wide text-slate-400 uppercase">
                    Loyalty Points Balance
                  </p>
                  <p className="text-lg font-extrabold text-emerald-400">
                    {loyaltyPoints} pts
                  </p>
                </div>

                <button
                  type="button"
                  disabled={loyaltyPoints < 100}
                  onClick={onRedeemReward}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-emerald-400 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-400"
                >
                  <Gift className="h-3.5 w-3.5" />
                  Redeem 100 Pts Reward
                </button>
              </div>
            </div>
          )}

          {/* Log Entries or Empty State */}
          {logs.length === 0 ? (
            <div className="flex min-h-[260px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50/70 p-6 text-center">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-xs">
                <Activity className="h-5 w-5 text-slate-400" />
              </div>
              <p className="text-sm font-medium text-slate-600">
                Waiting for customer interaction...
              </p>
              <p className="mt-1 max-w-xs text-xs text-slate-400">
                Activity logs, positive review confirmations, and private
                damage-control alerts will appear here in real time.
              </p>
            </div>
          ) : (
            <div className="max-h-[380px] space-y-3 overflow-y-auto pr-0.5">
              {logs.map((entry) => {
                if (entry.type === 'checkin') {
                  return (
                    <div
                      key={entry.id}
                      className="flex items-start justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-500" />
                        <p className="text-xs font-medium text-slate-700">
                          Check-in message sent to{' '}
                          <span className="font-semibold text-slate-900">
                            {entry.customerName}
                          </span>
                          {entry.pointsEarned !== undefined && (
                            <span className="ml-1.5 rounded bg-emerald-100 px-1.5 py-0.5 text-[10px] font-bold text-emerald-800">
                              +{entry.pointsEarned} pts
                            </span>
                          )}
                        </p>
                      </div>
                      <span className="shrink-0 text-[10px] font-medium text-slate-400">
                        {entry.timestamp}
                      </span>
                    </div>
                  );
                }

                if (entry.type === 'redemption') {
                  return (
                    <div
                      key={entry.id}
                      className="flex items-start justify-between gap-3 rounded-xl border border-indigo-200 bg-indigo-50/70 px-3.5 py-2.5"
                    >
                      <div className="flex items-center gap-2">
                        <Gift className="h-3.5 w-3.5 shrink-0 text-indigo-600" />
                        <p className="text-xs font-medium text-indigo-950">
                          Redeemed{' '}
                          <span className="font-bold">
                            {entry.pointsRedeemed} pts
                          </span>{' '}
                          reward for {entry.customerName} (Balance:{' '}
                          {entry.remainingBalance} pts)
                        </p>
                      </div>
                      <span className="shrink-0 text-[10px] font-medium text-indigo-500">
                        {entry.timestamp}
                      </span>
                    </div>
                  );
                }

                if (entry.type === 'delivery_order') {
                  return (
                    <div
                      key={entry.id}
                      className="rounded-xl border border-sky-200 bg-sky-50/80 p-4 shadow-2xs"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wide text-sky-900">
                          <Package className="h-4 w-4 text-sky-600" />
                          📦 NEW IN-HOUSE DELIVERY ORDER
                        </span>
                        <span className="text-[10px] font-medium text-sky-700/80">
                          {entry.timestamp}
                        </span>
                      </div>
                      <div className="mt-2 space-y-1 text-xs text-sky-950">
                        <p>
                          <span className="font-semibold">Customer:</span>{' '}
                          {entry.customerName} ({entry.customerPhone})
                        </p>
                        <p>
                          <span className="font-semibold">Order:</span>{' '}
                          {entry.itemsSummary} —{' '}
                          <span className="font-bold">₹{entry.totalPrice}</span>
                        </p>
                        <p>
                          <span className="font-semibold">Delivery:</span>{' '}
                          {entry.address}
                        </p>
                      </div>
                    </div>
                  );
                }

                if (entry.type === 'handoff') {
                  return (
                    <div
                      key={entry.id}
                      className="rounded-xl border border-amber-300 bg-amber-50 p-3.5 shadow-2xs"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-900">
                          <MessageCircle className="h-4 w-4 text-amber-600" />
                          Customer requested live owner chat
                        </span>
                        <span className="text-[10px] font-medium text-amber-700">
                          {entry.timestamp}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-amber-900">
                        {entry.customerName} ({entry.customerPhone}) is waiting
                        in WhatsApp. Use the reply box below.
                      </p>
                    </div>
                  );
                }

                if (entry.type === 'positive') {
                  return (
                    <div
                      key={entry.id}
                      className="rounded-xl border border-emerald-200 bg-emerald-50/80 p-4 shadow-2xs"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold tracking-wide text-emerald-800">
                          ✅ POSITIVE REVIEW FLOW
                        </span>
                        <span className="text-[10px] font-medium text-emerald-700/80">
                          {entry.timestamp}
                        </span>
                      </div>
                      <div className="mt-2.5 space-y-1 text-xs text-emerald-950">
                        <p>
                          <span className="font-semibold">Customer:</span>{' '}
                          {entry.customerName} ({entry.customerPhone})
                        </p>
                        <p>
                          <span className="font-semibold">Rating:</span> 1 —
                          Very Good
                        </p>
                        <p>
                          <span className="font-semibold">Status:</span> Direct
                          Google Review link delivered.
                        </p>
                      </div>
                    </div>
                  );
                }

                return (
                  <div
                    key={entry.id}
                    className={`rounded-xl border p-4 shadow-xs transition-colors ${
                      entry.resolved
                        ? 'border-emerald-300 bg-emerald-50/60'
                        : 'border-rose-300 bg-gradient-to-br from-rose-50 to-amber-50/70'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 text-xs font-bold tracking-wide ${
                          entry.resolved ? 'text-emerald-800' : 'text-rose-800'
                        }`}
                      >
                        {entry.resolved ? (
                          <>
                            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                            ✅ Resolved by Owner
                          </>
                        ) : (
                          <>
                            <ShieldAlert className="h-4 w-4 text-rose-600" />
                            🚨 PRIVATE DAMAGE-CONTROL ALERT
                          </>
                        )}
                      </span>
                      <span className="text-[10px] font-medium text-slate-500">
                        {entry.timestamp}
                      </span>
                    </div>

                    <div className="mt-2.5 space-y-1.5 text-xs text-slate-800">
                      <p>
                        <span className="font-semibold">Customer:</span>{' '}
                        {entry.customerName} ({entry.customerPhone})
                      </p>
                      <p>
                        <span className="font-semibold">Rating:</span>{' '}
                        {entry.rating}
                      </p>
                      <p className="rounded-lg border border-rose-200/70 bg-white/80 px-2.5 py-2 text-slate-900">
                        <span className="font-semibold">Complaint:</span>{' '}
                        &lsquo;{entry.complaint}&rsquo;
                      </p>
                      <p className="text-slate-700">
                        <span className="font-semibold">Auto-Action:</span>{' '}
                        Customer reassured + 50 Recovery Points added.
                      </p>
                    </div>

                    <div className="mt-3.5 flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleCallCustomer(entry.id)}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 shadow-2xs transition-colors hover:bg-slate-50"
                      >
                        <PhoneCall className="h-3.5 w-3.5 text-emerald-600" />
                        {callingId === entry.id
                          ? `Dialing ${entry.customerPhone}...`
                          : 'Call Customer Now'}
                      </button>

                      <button
                        type="button"
                        onClick={() => onToggleResolved(entry.id)}
                        className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold shadow-2xs transition-colors ${
                          entry.resolved
                            ? 'border border-emerald-300 bg-emerald-100 text-emerald-900 hover:bg-emerald-200'
                            : 'bg-slate-900 text-white hover:bg-slate-800'
                        }`}
                      >
                        {entry.resolved
                          ? '✅ Resolved by Owner'
                          : 'Mark Resolved'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* V3 Live Owner Reply Box */}
        {showOwnerReplyBox && (
          <form
            onSubmit={handleOwnerReplySubmit}
            className="border-t border-slate-200 pt-3.5"
          >
            <label
              htmlFor="owner-reply-input"
              className="mb-1.5 block text-[11px] font-semibold tracking-wide text-slate-600 uppercase"
            >
              Live Owner Reply Box
            </label>
            <div className="flex items-center gap-2">
              <input
                id="owner-reply-input"
                type="text"
                value={ownerReplyDraft}
                onChange={(e) => setOwnerReplyDraft(e.target.value)}
                placeholder="Reply directly to customer's WhatsApp..."
                className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-slate-900 focus:bg-white focus:outline-none"
              />
              <button
                type="submit"
                disabled={!ownerReplyDraft.trim()}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-500"
              >
                <Send className="h-3.5 w-3.5" />
                Send
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
