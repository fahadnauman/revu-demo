import { useEffect, useRef, useState } from 'react';
import {
  BadgeCheck,
  CheckCheck,
  ExternalLink,
  MessageSquare,
  Send,
  ShoppingBag,
  Sparkles,
  Star,
} from 'lucide-react';
import type {
  ActiveSession,
  ChatMessage,
  MenuItem,
  ProductVariant,
  RatingChoice,
} from '../types';

export type ConciergeChipType = 'open' | 'menu' | 'delivery' | 'owner';

interface WhatsAppColumnProps {
  activeVariant: ProductVariant;
  businessName: string;
  activeSession: ActiveSession | null;
  totalVisits: number;
  isLiveHandoff: boolean;
  isAwaitingDeliveryAddress: boolean;
  messages: ChatMessage[];
  isTyping: boolean;
  quickRepliesDisabled: boolean;
  isComplaintInputEnabled: boolean;
  onSelectQuickReply: (choice: RatingChoice) => void;
  onSubmitCustomerText: (text: string) => void;
  onTriggerConciergeChip: (chip: ConciergeChipType) => void;
  onOrderMenuItem: (item: MenuItem) => void;
  onOrderSampleDelivery: (order: { label: string; price: number }) => void;
}

const QUICK_REPLIES: RatingChoice[] = [
  '1: Very good',
  '2: Not medium',
  '3: Very low',
];

const CONCIERGE_CHIPS: { id: ConciergeChipType; label: string }[] = [
  { id: 'open', label: '🕒 Are you open?' },
  { id: 'menu', label: '📋 View Menu / Services' },
  { id: 'delivery', label: '🛵 Order In-House Delivery' },
  { id: 'owner', label: '💬 Talk to Owner' },
];

export function WhatsAppColumn({
  activeVariant,
  businessName,
  activeSession,
  totalVisits,
  isLiveHandoff,
  isAwaitingDeliveryAddress,
  messages,
  isTyping,
  quickRepliesDisabled,
  isComplaintInputEnabled,
  onSelectQuickReply,
  onSubmitCustomerText,
  onTriggerConciergeChip,
  onOrderMenuItem,
  onOrderSampleDelivery,
}: WhatsAppColumnProps) {
  const [draft, setDraft] = useState('');
  const [reviewClicked, setReviewClicked] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const initial = businessName.trim().charAt(0).toUpperCase() || 'R';
  const isConcierge = activeVariant === 'v3';
  const isInputEnabled = isConcierge || isComplaintInputEnabled;

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed || !isInputEnabled) return;
    onSubmitCustomerText(trimmed);
    setDraft('');
  };

  const getInputPlaceholder = () => {
    if (isComplaintInputEnabled) return 'Type what went wrong...';
    if (isAwaitingDeliveryAddress) return 'Enter your delivery address / flat no...';
    if (isLiveHandoff) return 'Chatting live with Owner...';
    if (isConcierge) return 'Ask anything or tap a quick action...';
    return 'Quick-reply or waiting for prompt...';
  };

  return (
    <section className="flex flex-col rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-600 text-xs font-bold text-white">
            2
          </div>
          <h2 className="text-sm font-semibold tracking-tight text-slate-900">
            2. Customer&apos;s WhatsApp
          </h2>
        </div>
        <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2 py-1 text-[11px] font-medium text-emerald-700">
          <MessageSquare className="h-3 w-3" />
          Customer View
        </span>
      </div>

      <div className="flex flex-1 flex-col p-4">
        {/* Realistic WhatsApp Mobile Chat Frame */}
        <div className="flex h-[560px] flex-col overflow-hidden rounded-2xl border border-slate-300 shadow-inner">
          {/* WhatsApp Header */}
          <div className="flex items-center justify-between gap-2 bg-[#075E54] px-4 py-3 text-white">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-sm font-bold text-[#075E54]">
                {initial}
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <p className="truncate text-sm font-semibold">
                    {businessName.trim() || 'Business Account'}
                  </p>
                  <BadgeCheck className="h-4 w-4 shrink-0 text-sky-300" />
                </div>
                <p className="truncate text-[11px] text-emerald-100/90">
                  Official Business Account • Online
                </p>
              </div>
            </div>

            {isConcierge && isLiveHandoff && (
              <span className="shrink-0 rounded-full bg-amber-400/20 px-2 py-0.5 text-[10px] font-semibold text-amber-200 ring-1 ring-amber-300/40">
                Live Owner
              </span>
            )}
          </div>

          {/* V3 Returning-Customer Memory Banner */}
          {isConcierge && activeSession && (
            <div className="flex items-center gap-2 border-b border-amber-200 bg-amber-50 px-3.5 py-2 text-[11px] font-medium text-amber-950">
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-amber-600" />
              <span className="truncate">
                Welcome back{' '}
                <strong className="font-semibold">
                  {activeSession.customerName}
                </strong>
                ! Visit #{totalVisits} • Saved preference:{' '}
                <strong className="font-semibold">
                  {activeSession.memoryPreference}
                </strong>
              </span>
            </div>
          )}

          {/* WhatsApp Messages Area */}
          <div className="wa-wallpaper flex-1 space-y-3 overflow-y-auto px-3.5 py-4">
            {messages.length === 0 && !isTyping ? (
              <div className="flex h-full flex-col items-center justify-center px-6 text-center">
                <div className="rounded-xl bg-white/90 px-4 py-3 shadow-xs">
                  <p className="text-xs font-medium text-slate-600">
                    No messages yet.
                  </p>
                  <p className="mt-1 text-[11px] text-slate-400">
                    {isConcierge
                      ? 'Simulate a checkout in Column 1 or tap any Concierge quick action below.'
                      : 'Click "Simulate Customer Checkout" in Column 1 to start the WhatsApp flow.'}
                  </p>
                </div>
              </div>
            ) : (
              <>
                <div className="flex justify-center">
                  <span className="rounded-md bg-white/85 px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-slate-500 uppercase shadow-2xs">
                    Today
                  </span>
                </div>

                {messages.map((msg) => {
                  const isCustomer = msg.sender === 'customer';
                  const isOwner = msg.sender === 'owner';
                  return (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${
                        isCustomer ? 'items-end' : 'items-start'
                      }`}
                    >
                      <div
                        className={`relative max-w-[88%] rounded-xl px-3.5 py-2.5 text-[13px] leading-relaxed shadow-xs ${
                          isCustomer
                            ? 'rounded-tr-xs bg-[#D9FDD3] text-slate-900'
                            : isOwner
                              ? 'rounded-tl-xs border border-amber-200 bg-amber-50 text-slate-900'
                              : 'rounded-tl-xs bg-white text-slate-800'
                        }`}
                      >
                        <p className="whitespace-pre-line">{msg.text}</p>

                        {msg.menuItems && msg.menuItems.length > 0 && (
                          <div className="mt-2.5 space-y-1.5 border-t border-slate-100 pt-2">
                            {msg.menuItems.map((item) => (
                              <div
                                key={item.id}
                                className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5"
                              >
                                <div className="min-w-0">
                                  <p className="truncate text-xs font-semibold text-slate-800">
                                    {item.name}
                                  </p>
                                  <p className="text-[11px] font-medium text-emerald-700">
                                    ₹{item.price}
                                  </p>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => onOrderMenuItem(item)}
                                  className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-md bg-[#00A884] px-2.5 py-1 text-[11px] font-semibold text-white transition-colors hover:bg-[#008f6f]"
                                >
                                  <ShoppingBag className="h-3 w-3" />
                                  Order Item
                                </button>
                              </div>
                            ))}
                          </div>
                        )}

                        {msg.hasDeliveryQuickOrder && (
                          <div className="mt-2.5 border-t border-slate-100 pt-2">
                            <button
                              type="button"
                              onClick={() =>
                                onOrderSampleDelivery(
                                  msg.hasDeliveryQuickOrder!
                                )
                              }
                              className="flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-left text-xs font-semibold text-emerald-900 transition-colors hover:bg-emerald-100"
                            >
                              <span>
                                ⚡ Tap Quick Order:{' '}
                                {msg.hasDeliveryQuickOrder.label} • ₹
                                {msg.hasDeliveryQuickOrder.price}
                              </span>
                            </button>
                          </div>
                        )}

                        {msg.hasReviewCard && (
                          <button
                            type="button"
                            onClick={() => setReviewClicked(true)}
                            className="mt-2.5 flex w-full cursor-pointer items-center gap-2.5 rounded-lg border border-emerald-200 bg-emerald-50/90 p-2.5 text-left transition-colors hover:bg-emerald-100/80"
                          >
                            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-400 text-white shadow-2xs">
                              <Star className="h-4 w-4 fill-white" />
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="text-xs font-semibold text-slate-900">
                                Leave a 5-Star Google Review
                              </p>
                              <p className="truncate text-[11px] font-medium text-emerald-700">
                                maps.google.com/review
                              </p>
                            </div>
                            <ExternalLink className="h-3.5 w-3.5 shrink-0 text-emerald-700" />
                          </button>
                        )}

                        {msg.hasReviewCard && reviewClicked && (
                          <p className="mt-1.5 text-[11px] font-medium text-emerald-700">
                            ✓ Simulated Google Review link opened
                          </p>
                        )}

                        <div className="mt-1 flex items-center justify-end gap-1 text-[10px] text-slate-400">
                          <span>{msg.timestamp}</span>
                          {isCustomer && (
                            <CheckCheck className="h-3.5 w-3.5 text-sky-500" />
                          )}
                        </div>
                      </div>

                      {msg.hasQuickReplies && (
                        <div className="mt-2 flex w-full max-w-[88%] flex-col gap-1.5">
                          {QUICK_REPLIES.map((option) => (
                            <button
                              key={option}
                              type="button"
                              disabled={quickRepliesDisabled}
                              onClick={() => onSelectQuickReply(option)}
                              className={`w-full rounded-lg border px-3 py-2 text-center text-xs font-semibold shadow-2xs transition-all ${
                                quickRepliesDisabled
                                  ? 'cursor-not-allowed border-slate-200/80 bg-white/60 text-slate-400'
                                  : 'cursor-pointer border-emerald-200 bg-white text-[#075E54] hover:border-emerald-400 hover:bg-emerald-50 active:scale-[0.99]'
                              }`}
                            >
                              {option}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}

                {isTyping && (
                  <div className="flex items-start">
                    <div className="flex items-center gap-1.5 rounded-xl rounded-tl-xs bg-white px-3.5 py-2.5 shadow-xs">
                      <span className="typing-dot-1 h-1.5 w-1.5 rounded-full bg-slate-400" />
                      <span className="typing-dot-2 h-1.5 w-1.5 rounded-full bg-slate-400" />
                      <span className="typing-dot-3 h-1.5 w-1.5 rounded-full bg-slate-400" />
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </>
            )}
          </div>

          {/* V3 Concierge Quick-Action Chips */}
          {isConcierge && (
            <div className="flex flex-wrap gap-1.5 border-t border-slate-200 bg-[#F7F8FA] px-3 py-2">
              {CONCIERGE_CHIPS.map((chip) => (
                <button
                  key={chip.id}
                  type="button"
                  onClick={() => onTriggerConciergeChip(chip.id)}
                  className="cursor-pointer rounded-full border border-emerald-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-[#075E54] shadow-2xs transition-colors hover:border-emerald-400 hover:bg-emerald-50"
                >
                  {chip.label}
                </button>
              ))}
            </div>
          )}

          {/* WhatsApp Bottom Input Bar */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-slate-200 bg-[#F0F2F5] px-3 py-2.5"
          >
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              disabled={!isInputEnabled}
              placeholder={getInputPlaceholder()}
              className="flex-1 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-400"
            />
            <button
              type="submit"
              disabled={!isInputEnabled || !draft.trim()}
              aria-label="Send message"
              className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#00A884] text-white shadow-xs transition-colors hover:bg-[#008f6f] disabled:cursor-not-allowed disabled:bg-slate-300"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
