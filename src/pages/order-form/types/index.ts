export interface OrderFormData {
  customerName: string;
  location: string;
  phoneNumber: string;
  quantity: number;
  notes?: string;
}

export interface OrderFormErrors {
  customerName?: string;
  location?: string;
  phoneNumber?: string;
  quantity?: string;
  notes?: string;
}

export interface OrderSummary {
  method: 'pickup' | 'delivery';
  methodLabel: string;
  timeSlot: string;
  date: string;
  quantity: number;
  pricePerUnit: number;
  subtotal: number;
  deliveryFee: number;
  total: number;
}

export interface ValidationRule {
  required?: boolean;
  minLength?: number;
  maxLength?: number;
  pattern?: RegExp;
  min?: number;
  max?: number;
  custom?: (value: any) => boolean;
  message: string;
}

export interface FormField {
  name: keyof OrderFormData;
  label: string;
  type: 'text' | 'tel' | 'number' | 'textarea';
  placeholder: string;
  description?: string;
  validation: ValidationRule[];
}