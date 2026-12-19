export type ProductVariant = 'v1' | 'v2' | 'v3';

export type RatingChoice = '1: Very good' | '2: Not medium' | '3: Very low';

export interface MenuItem {
  id: string;
  name: string;
  price: number;
}

export interface BusinessPreset {
  id: 'cafe' | 'clinic' | 'salon';
  label: string;
  businessName: string;
  customerName: string;
  customerPhone: string;
  memoryPreference: string;
  sampleDeliveryOrder: {
    label: string;
    price: number;
  };
  menuItems: MenuItem[];
}

export interface ChatMessage {
  id: string;
  sender: 'business' | 'customer' | 'owner';
  text: string;
  timestamp: string;
  hasQuickReplies?: boolean;
  hasReviewCard?: boolean;
  menuItems?: MenuItem[];
  hasDeliveryQuickOrder?: {
    label: string;
    price: number;
  };
}

export type OwnerLogEntry =
  | {
      id: string;
      type: 'checkin';
      timestamp: string;
      customerName: string;
      businessName: string;
      pointsEarned?: number;
    }
  | {
      id: string;
      type: 'positive';
      timestamp: string;
      customerName: string;
      customerPhone: string;
      businessName: string;
    }
  | {
      id: string;
      type: 'negative';
      timestamp: string;
      customerName: string;
      customerPhone: string;
      businessName: string;
      rating: '2: Not medium' | '3: Very low';
      complaint: string;
      resolved: boolean;
    }
  | {
      id: string;
      type: 'redemption';
      timestamp: string;
      customerName: string;
      pointsRedeemed: number;
      remainingBalance: number;
    }
  | {
      id: string;
      type: 'delivery_order';
      timestamp: string;
      customerName: string;
      customerPhone: string;
      itemsSummary: string;
      totalPrice: number;
      address: string;
    }
  | {
      id: string;
      type: 'handoff';
      timestamp: string;
      customerName: string;
      customerPhone: string;
    };

export interface ActiveSession {
  businessName: string;
  customerName: string;
  customerPhone: string;
  memoryPreference: string;
}
