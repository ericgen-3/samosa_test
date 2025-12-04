export interface InvoiceItem {
  id: string;
  name: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

export interface InvoiceDetails {
  orderId: string;
  orderDate: Date;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  deliveryAddress?: string;
  fulfillmentMethod: 'pickup' | 'delivery';
  timeSlot: string;
  items: InvoiceItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  paymentStatus: 'pending' | 'paid' | 'failed';
  notes?: string;
}

export interface InvoiceActionsProps {
  orderId: string;
  onPrint: () => void;
  onDownload: () => void;
  onEmail: () => void;
}