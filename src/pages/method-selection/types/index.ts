export interface DeliveryMethod {
  id: 'pickup' | 'delivery';
  name: string;
  icon: string;
  description: string;
  estimatedTime: string;
  cost: number;
  availability: boolean;
  details: string[];
}

export interface LocationDetails {
  type: 'pickup' | 'delivery';
  address: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  operatingHours: string;
  contactNumber: string;
  additionalInfo: string[];
}

export interface MethodSelectionState {
  selectedMethod: 'pickup' | 'delivery' | null;
  isLoading: boolean;
  error: string | null;
}