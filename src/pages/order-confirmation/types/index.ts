export interface OrderDetails {
  orderId: string;
  orderReference: string;
  method: 'pickup' | 'delivery';
  timeSlot: string;
  quantity: number;
  totalAmount: number;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  location: string;
  orderDate: Date;
  status: 'confirmed' | 'processing' | 'ready' | 'completed';
}

export interface OrderSummaryItem {
  label: string;
  value: string;
  icon?: string;
  highlight?: boolean;
}

export interface ActionButton {
  label: string;
  icon: string;
  variant: 'primary' | 'secondary' | 'outline';
  action: () => void;
}