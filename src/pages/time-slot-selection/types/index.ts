export interface TimeSlot {
  id: string;
  startTime: string;
  endTime: string;
  date: string;
  capacity: number;
  remainingCapacity: number;
  isAvailable: boolean;
  method: 'pickup' | 'delivery';
}

export interface DateNavigation {
  currentDate: Date;
  availableDates: Date[];
}

export interface MethodInfo {
  type: 'pickup' | 'delivery';
  estimatedTime: string;
  icon: string;
}

export interface TimeFilter {
  id: string;
  label: string;
  timeRange: string;
  startHour: number;
  endHour: number;
}

export interface SelectedSlotInfo {
  slot: TimeSlot | null;
  method: MethodInfo;
  date: Date;
}