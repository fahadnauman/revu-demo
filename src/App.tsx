import { useCallback, useEffect, useRef, useState } from 'react';
import { OwnerAlertColumn } from './components/OwnerAlertColumn';
import { ShopCounterColumn } from './components/ShopCounterColumn';
import { TopBar } from './components/TopBar';
import { WhatsAppColumn, type ConciergeChipType } from './components/WhatsAppColumn';
import type {
  ActiveSession,
  BusinessPreset,
  ChatMessage,
  MenuItem,
  OwnerLogEntry,
  ProductVariant,
  RatingChoice,
} from './types';

const PRESETS: BusinessPreset[] = [
  {
    id: 'cafe',
    label: 'Cafe Preset',
    businessName: 'Brew & Bean Cafe',
    customerName: 'Rahul',
    customerPhone: '+91 98765 43210',
    memoryPreference: 'Less sugar / Window table',
    sampleDeliveryOrder: {
      label: 'Cold Brew + Croissant',
      price: 380,
    },
    menuItems: [
      { id: 'c1', name: 'Artisan Cold Brew', price: 220 },
      { id: 'c2', name: 'Butter Croissant', price: 160 },
      { id: 'c3', name: 'Hazelnut Flat White', price: 240 },
    ],
  },
  {
    id: 'clinic',
    label: 'Clinic Preset',
    businessName: 'CarePlus Dental Clinic',
    customerName: 'Ananya',
    customerPhone: '+91 98112 55432',
    memoryPreference: 'Morning slot / Dr. Mehta',
    sampleDeliveryOrder: {
      label: 'Post-Care Dental Kit',
      price: 550,
    },
    menuItems: [
      { id: 'cl1', name: 'Dental Consultation & Scan', price: 500 },
      { id: 'cl2', name: 'Ultrasonic Scaling & Polish', price: 1200 },
      { id: 'cl3', name: 'Home Whitening Care Kit', price: 950 },
    ],
  },
  {
    id: 'salon',
    label: 'Salon Preset',
    businessName: 'Luxe & Loom Salon',
    customerName: 'Priya',
    customerPhone: '+91 99204 88123',
    memoryPreference: 'Warm towel / Stylist Zara',
    sampleDeliveryOrder: {
      label: 'Argan Hair Serum + Mask',
      price: 890,
    },
    menuItems: [
      { id: 's1', name: 'Signature Haircut & Blowdry', price: 850 },
      { id: 's2', name: 'Keratin Spa Ritual', price: 1800 },
      { id: 's3', name: 'Botanical Scalp Therapy', price: 1100 },
    ],
  },
];

function formatTime(): string {
  return new Date().toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });
}

function createId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function App() {
  const [activeVariant, setActiveVariant] = useState<ProductVariant>('v1');
  const [businessName, setBusinessName] = useState(PRESETS[0].businessName);
  const [customerName, setCustomerName] = useState(PRESETS[0].customerName);
  const [customerPhone, setCustomerPhone] = useState(PRESETS[0].customerPhone);
  const [activePresetId, setActivePresetId] = useState<string | null>('cafe');

  // V2 Rewards state
  const [billAmount, setBillAmount] = useState('450');
  const [autoPosSync, setAutoPosSync] = useState(true);
  const [totalVisits, setTotalVisits] = useState(3);
  const [loyaltyPoints, setLoyaltyPoints] = useState(100);

  // Chat & simulation state
  const [isSending, setIsSending] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [quickRepliesDisabled, setQuickRepliesDisabled] = useState(false);
  const [isComplaintInputEnabled, setIsComplaintInputEnabled] = useState(false);
  const [selectedNegativeRating, setSelectedNegativeRating] = useState<
    '2: Not medium' | '3: Very low' | null
  >(null);

  // V3 Concierge state
  const [isLiveHandoff, setIsLiveHandoff] = useState(false);
  const [isAwaitingDeliveryAddress, setIsAwaitingDeliveryAddress] =
    useState(false);

  const [activeSession, setActiveSession] = useState<ActiveSession | null>(
    null
  );
  const [sessionKey, setSessionKey] = useState(0);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [logs, setLogs] = useState<OwnerLogEntry[]>([]);

  const timersRef = useRef<number[]>([]);

  const clearPendingTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  useEffect(() => {
    return () => clearPendingTimers();
  }, [clearPendingTimers]);

  const scheduleTimeout = useCallback((fn: () => void, delayMs: number) => {
    const id = window.setTimeout(() => {
      timersRef.current = timersRef.current.filter((t) => t !== id);
      fn();
    }, delayMs);
    timersRef.current.push(id);
  }, []);

  const currentPreset =
    PRESETS.find((p) => p.id === activePresetId) ?? PRESETS[0];

  const handleSelectPreset = (preset: BusinessPreset) => {
    setBusinessName(preset.businessName);
    setCustomerName(preset.customerName);
    setCustomerPhone(preset.customerPhone);
    setActivePresetId(preset.id);
  };

  const handleReset = () => {
    clearPendingTimers();
    setIsSending(false);
    setIsTyping(false);
    setQuickRepliesDisabled(false);
    setIsComplaintInputEnabled(false);
    setSelectedNegativeRating(null);
    setIsLiveHandoff(false);
    setIsAwaitingDeliveryAddress(false);
    setTotalVisits(3);
    setLoyaltyPoints(100);
    setActiveSession(null);
    setSessionKey((k) => k + 1);
    setMessages([]);
    setLogs([]);
  };

  const handleSimulateCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedBusiness = businessName.trim();
    const trimmedCustomer = customerName.trim();
    const trimmedPhone = customerPhone.trim();
    if (!trimmedBusiness || !trimmedCustomer || !trimmedPhone || isSending) {
      return;
    }

    clearPendingTimers();
    setIsSending(true);
    setIsTyping(false);
    setQuickRepliesDisabled(false);
    setIsComplaintInputEnabled(false);
    setSelectedNegativeRating(null);
    setIsAwaitingDeliveryAddress(false);
    setSessionKey((k) => k + 1);
    setMessages([]);

    const session: ActiveSession = {
      businessName: trimmedBusiness,
      customerName: trimmedCustomer,
      customerPhone: trimmedPhone,
      memoryPreference: activePresetId
        ? currentPreset.memoryPreference
        : 'Standard Member Profile',
    };
    setActiveSession(session);

    const isRewardsOrConcierge =
      activeVariant === 'v2' || activeVariant === 'v3';
    const parsedBill = Math.max(0, Number(billAmount) || 0);
    const earnedPoints = isRewardsOrConcierge
      ? Math.floor((parsedBill * 10) / 100)
      : 0;

    scheduleTimeout(() => {
      const now = formatTime();
      setIsSending(false);

      let updatedBalance = loyaltyPoints;
      if (isRewardsOrConcierge) {
        updatedBalance = loyaltyPoints + earnedPoints;
        setLoyaltyPoints(updatedBalance);
        setTotalVisits((v) => v + 1);
      }

      const greetingText = isRewardsOrConcierge
        ? `Hi ${session.customerName}, thanks for visiting ${session.businessName} today! You just earned +${earnedPoints} Loyalty Points! Total balance: ${updatedBalance} pts.\n\nHow was your experience? Tap a button below:`
        : `Hi ${session.customerName}, thanks for visiting ${session.businessName} today! How was your experience? Tap a button below:`;

      setMessages([
        {
          id: createId(),
          sender: 'business',
          text: greetingText,
          timestamp: now,
          hasQuickReplies: true,
        },
      ]);

      setLogs((prev) => [
        {
          id: createId(),
          type: 'checkin',
          timestamp: now,
          customerName: session.customerName,
          businessName: session.businessName,
          pointsEarned: isRewardsOrConcierge ? earnedPoints : undefined,
        },
        ...prev,
      ]);
    }, 800);
  };

  const handleSelectQuickReply = (choice: RatingChoice) => {
    if (quickRepliesDisabled || !activeSession) return;

    setQuickRepliesDisabled(true);
    const now = formatTime();

    setMessages((prev) => [
      ...prev,
      {
        id: createId(),
        sender: 'customer',
        text: choice,
        timestamp: now,
      },
    ]);

    setIsTyping(true);

    scheduleTimeout(() => {
      setIsTyping(false);
      const replyTime = formatTime();

      if (choice === '1: Very good') {
        setMessages((prev) => [
          ...prev,
          {
            id: createId(),
            sender: 'business',
            text: "Thank you for letting us know! We're glad you had a great visit. Could you take 10 seconds to share a Google Review to support us?",
            timestamp: replyTime,
            hasReviewCard: true,
          },
        ]);

        setLogs((prev) => [
          {
            id: createId(),
            type: 'positive',
            timestamp: replyTime,
            customerName: activeSession.customerName,
            customerPhone: activeSession.customerPhone,
            businessName: activeSession.businessName,
          },
          ...prev,
        ]);
      } else {
        setSelectedNegativeRating(choice);
        setMessages((prev) => [
          ...prev,
          {
            id: createId(),
            sender: 'business',
            text: "We are really sorry your visit wasn't 5-star. Your feedback matters—please reply here and tell us what went wrong so our team can make it right.",
            timestamp: replyTime,
          },
        ]);
        setIsComplaintInputEnabled(true);
      }
    }, 500);
  };

  const handleSubmitCustomerText = (text: string) => {
    // 1. Complaint flow (takes priority if awaiting complaint)
    if (isComplaintInputEnabled && activeSession && selectedNegativeRating) {
      setIsComplaintInputEnabled(false);
      const now = formatTime();

      setMessages((prev) => [
        ...prev,
        {
          id: createId(),
          sender: 'customer',
          text,
          timestamp: now,
        },
      ]);

      setIsTyping(true);

      scheduleTimeout(() => {
        setIsTyping(false);
        const replyTime = formatTime();

        if (activeVariant === 'v2' || activeVariant === 'v3') {
          setLoyaltyPoints((pts) => pts + 50);
        }

        setMessages((prev) => [
          ...prev,
          {
            id: createId(),
            sender: 'business',
            text: 'Thank you for sharing this honestly. Your issue has been escalated directly to our owner, and we have credited 50 Recovery Points to your profile so we can welcome you back properly.',
            timestamp: replyTime,
          },
        ]);

        setLogs((prev) => [
          {
            id: createId(),
            type: 'negative',
            timestamp: replyTime,
            customerName: activeSession.customerName,
            customerPhone: activeSession.customerPhone,
            businessName: activeSession.businessName,
            rating: selectedNegativeRating,
            complaint: text,
            resolved: false,
          },
          ...prev,
        ]);
      }, 500);
      return;
    }

    // 2. V3 Concierge free-text or delivery address flow
    if (activeVariant !== 'v3') return;

    const now = formatTime();
    const resolvedName =
      activeSession?.customerName ?? (customerName.trim() || 'Guest');
    const resolvedPhone =
      activeSession?.customerPhone ?? (customerPhone.trim() || '+91 00000 00000');

    setMessages((prev) => [
      ...prev,
      {
        id: createId(),
        sender: 'customer',
        text,
        timestamp: now,
      },
    ]);

    if (isAwaitingDeliveryAddress) {
      setIsAwaitingDeliveryAddress(false);
      const sample = currentPreset.sampleDeliveryOrder;
      setIsTyping(true);
      scheduleTimeout(() => {
        setIsTyping(false);
        const replyTime = formatTime();
        setMessages((prev) => [
          ...prev,
          {
            id: createId(),
            sender: 'business',
            text: `Got it! Confirmed "${sample.label}" (₹${sample.price}) for delivery to: ${text}. Our team is preparing it now!`,
            timestamp: replyTime,
          },
        ]);
        setLogs((prev) => [
          {
            id: createId(),
            type: 'delivery_order',
            timestamp: replyTime,
            customerName: resolvedName,
            customerPhone: resolvedPhone,
            itemsSummary: sample.label,
            totalPrice: sample.price,
            address: text,
          },
          ...prev,
        ]);
      }, 350);
    }
  };

  const handleTriggerConciergeChip = (chip: ConciergeChipType) => {
    if (activeVariant !== 'v3') return;

    const now = formatTime();
    const resolvedBusiness =
      activeSession?.businessName ?? (businessName.trim() || 'Our Store');
    const resolvedCustomer =
      activeSession?.customerName ?? (customerName.trim() || 'Guest');
    const resolvedPhone =
      activeSession?.customerPhone ?? (customerPhone.trim() || '+91 00000 00000');

    const chipLabels: Record<ConciergeChipType, string> = {
      open: '🕒 Are you open?',
      menu: '📋 View Menu / Services',
      delivery: '🛵 Order In-House Delivery',
      owner: '💬 Talk to Owner',
    };

    setMessages((prev) => [
      ...prev,
      {
        id: createId(),
        sender: 'customer',
        text: chipLabels[chip],
        timestamp: now,
      },
    ]);

    setIsTyping(true);

    scheduleTimeout(() => {
      setIsTyping(false);
      const replyTime = formatTime();

      if (chip === 'open') {
        setMessages((prev) => [
          ...prev,
          {
            id: createId(),
            sender: 'business',
            text: `Yes! ${resolvedBusiness} is OPEN right now until 10:30 PM. Want to reserve or order?`,
            timestamp: replyTime,
          },
        ]);
      } else if (chip === 'menu') {
        setMessages((prev) => [
          ...prev,
          {
            id: createId(),
            sender: 'business',
            text: `Here are our popular ${resolvedBusiness} picks. Tap any item to order:`,
            timestamp: replyTime,
            menuItems: currentPreset.menuItems,
          },
        ]);
      } else if (chip === 'delivery') {
        setIsAwaitingDeliveryAddress(true);
        setMessages((prev) => [
          ...prev,
          {
            id: createId(),
            sender: 'business',
            text: 'We deliver directly with zero aggregator fees! Reply with your delivery address / flat number below, or tap our quick combo:',
            timestamp: replyTime,
            hasDeliveryQuickOrder: currentPreset.sampleDeliveryOrder,
          },
        ]);
      } else if (chip === 'owner') {
        setIsLiveHandoff(true);
        setMessages((prev) => [
          ...prev,
          {
            id: createId(),
            sender: 'business',
            text: `Connecting you directly to the owner of ${resolvedBusiness}. They can reply right here in this chat!`,
            timestamp: replyTime,
          },
        ]);
        setLogs((prev) => [
          {
            id: createId(),
            type: 'handoff',
            timestamp: replyTime,
            customerName: resolvedCustomer,
            customerPhone: resolvedPhone,
          },
          ...prev,
        ]);
      }
    }, 300);
  };

  const handleOrderMenuItem = (item: MenuItem) => {
    const now = formatTime();
    const resolvedCustomer =
      activeSession?.customerName ?? (customerName.trim() || 'Guest');
    const resolvedPhone =
      activeSession?.customerPhone ?? (customerPhone.trim() || '+91 00000 00000');

    setMessages((prev) => [
      ...prev,
      {
        id: createId(),
        sender: 'customer',
        text: `Order: ${item.name} (₹${item.price})`,
        timestamp: now,
      },
      {
        id: createId(),
        sender: 'business',
        text: `Order received for ${item.name} (₹${item.price})! Our team has been notified.`,
        timestamp: now,
      },
    ]);

    setLogs((prev) => [
      {
        id: createId(),
        type: 'delivery_order',
        timestamp: now,
        customerName: resolvedCustomer,
        customerPhone: resolvedPhone,
        itemsSummary: item.name,
        totalPrice: item.price,
        address: 'In-House Quick Order',
      },
      ...prev,
    ]);
  };

  const handleOrderSampleDelivery = (order: { label: string; price: number }) => {
    setIsAwaitingDeliveryAddress(false);
    const now = formatTime();
    const resolvedCustomer =
      activeSession?.customerName ?? (customerName.trim() || 'Guest');
    const resolvedPhone =
      activeSession?.customerPhone ?? (customerPhone.trim() || '+91 00000 00000');

    setMessages((prev) => [
      ...prev,
      {
        id: createId(),
        sender: 'customer',
        text: `Quick Order: ${order.label} • ₹${order.price}`,
        timestamp: now,
      },
      {
        id: createId(),
        sender: 'business',
        text: `Confirmed! Your ${order.label} (₹${order.price}) is being prepared for express delivery.`,
        timestamp: now,
      },
    ]);

    setLogs((prev) => [
      {
        id: createId(),
        type: 'delivery_order',
        timestamp: now,
        customerName: resolvedCustomer,
        customerPhone: resolvedPhone,
        itemsSummary: order.label,
        totalPrice: order.price,
        address: 'Saved Customer Address (Verified)',
      },
      ...prev,
    ]);
  };

  const handleRedeemReward = () => {
    if (loyaltyPoints < 100) return;
    const remaining = loyaltyPoints - 100;
    setLoyaltyPoints(remaining);
    const resolvedCustomer =
      activeSession?.customerName ?? (customerName.trim() || 'Guest');

    setLogs((prev) => [
      {
        id: createId(),
        type: 'redemption',
        timestamp: formatTime(),
        customerName: resolvedCustomer,
        pointsRedeemed: 100,
        remainingBalance: remaining,
      },
      ...prev,
    ]);
  };

  const handleSendOwnerReply = (message: string) => {
    if (activeVariant !== 'v3') return;
    setIsLiveHandoff(true);
    setMessages((prev) => [
      ...prev,
      {
        id: createId(),
        sender: 'owner',
        text: `👤 Owner: ${message}`,
        timestamp: formatTime(),
      },
    ]);
  };

  const handleToggleResolved = (entryId: string) => {
    setLogs((prev) =>
      prev.map((entry) =>
        entry.id === entryId && entry.type === 'negative'
          ? { ...entry, resolved: !entry.resolved }
          : entry
      )
    );
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <TopBar
        presets={PRESETS}
        activePresetId={activePresetId}
        activeVariant={activeVariant}
        onSelectVariant={setActiveVariant}
        onSelectPreset={handleSelectPreset}
        onReset={handleReset}
      />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3 lg:items-stretch">
          <ShopCounterColumn
            activeVariant={activeVariant}
            businessName={businessName}
            customerName={customerName}
            customerPhone={customerPhone}
            billAmount={billAmount}
            autoPosSync={autoPosSync}
            isSending={isSending}
            onChangeBusinessName={(val) => {
              setBusinessName(val);
              setActivePresetId(null);
            }}
            onChangeCustomerName={(val) => {
              setCustomerName(val);
              setActivePresetId(null);
            }}
            onChangeCustomerPhone={(val) => {
              setCustomerPhone(val);
              setActivePresetId(null);
            }}
            onChangeBillAmount={setBillAmount}
            onToggleAutoPosSync={() => setAutoPosSync((s) => !s)}
            onSimulateCheckout={handleSimulateCheckout}
          />

          <WhatsAppColumn
            key={sessionKey}
            activeVariant={activeVariant}
            businessName={activeSession?.businessName ?? businessName}
            activeSession={activeSession}
            totalVisits={totalVisits}
            isLiveHandoff={isLiveHandoff}
            isAwaitingDeliveryAddress={isAwaitingDeliveryAddress}
            messages={messages}
            isTyping={isTyping}
            quickRepliesDisabled={quickRepliesDisabled}
            isComplaintInputEnabled={isComplaintInputEnabled}
            onSelectQuickReply={handleSelectQuickReply}
            onSubmitCustomerText={handleSubmitCustomerText}
            onTriggerConciergeChip={handleTriggerConciergeChip}
            onOrderMenuItem={handleOrderMenuItem}
            onOrderSampleDelivery={handleOrderSampleDelivery}
          />

          <OwnerAlertColumn
            activeVariant={activeVariant}
            customerName={activeSession?.customerName ?? customerName}
            customerPhone={activeSession?.customerPhone ?? customerPhone}
            totalVisits={totalVisits}
            loyaltyPoints={loyaltyPoints}
            logs={logs}
            onToggleResolved={handleToggleResolved}
            onRedeemReward={handleRedeemReward}
            onSendOwnerReply={handleSendOwnerReply}
          />
        </div>
      </main>
    </div>
  );
}

export default App;
