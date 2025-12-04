import { useState, useEffect, useMemo } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Header from '../../components/ui/Header';
import OrderProgressIndicator from '../../components/ui/OrderProgressIndicator';
import DateNavigator from './components/DateNavigator';
import MethodConfirmation from './components/MethodConfirmation';
import TimeFilterBar from './components/TimeFilterBar';
import TimeSlotGrid from './components/TimeSlotGrid';
import SelectedSlotSummary from './components/SelectedSlotSummary';
import { TimeSlot, DateNavigation, MethodInfo, TimeFilter, SelectedSlotInfo } from './types';

const TimeSlotSelection = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const methodFromState = location.state?.method || 'pickup';

  const [selectedMethod] = useState<MethodInfo>({
    type: methodFromState,
    estimatedTime: methodFromState === 'pickup' ? '15-20 minutes' : '30-45 minutes',
    icon: methodFromState === 'pickup' ? 'Store' : 'Truck'
  });

  const generateAvailableDates = (): Date[] => {
    const dates: Date[] = [];
    const today = new Date();
    for (let i = 0; i < 7; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      dates.push(date);
    }
    return dates;
  };

  const [dateNavigation, setDateNavigation] = useState<DateNavigation>({
    currentDate: new Date(),
    availableDates: generateAvailableDates()
  });

  const timeFilters: TimeFilter[] = [
    { id: 'all', label: 'All Day', timeRange: '09:00 - 21:00', startHour: 9, endHour: 21 },
    { id: 'morning', label: 'Morning', timeRange: '09:00 - 12:00', startHour: 9, endHour: 12 },
    { id: 'afternoon', label: 'Afternoon', timeRange: '12:00 - 17:00', startHour: 12, endHour: 17 },
    { id: 'evening', label: 'Evening', timeRange: '17:00 - 21:00', startHour: 17, endHour: 21 }
  ];

  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [selectedSlot, setSelectedSlot] = useState<TimeSlot | null>(null);

  const generateTimeSlots = (date: Date, method: string): TimeSlot[] => {
    const slots: TimeSlot[] = [];
    const dateStr = date.toISOString().split('T')[0];
    
    const startHour = 9;
    const endHour = 21;
    
    for (let hour = startHour; hour < endHour; hour++) {
      for (let minute = 0; minute < 60; minute += 30) {
        const startTime = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
        const endMinute = minute + 30;
        const endHourAdjusted = endMinute === 60 ? hour + 1 : hour;
        const endMinuteAdjusted = endMinute === 60 ? 0 : endMinute;
        const endTime = `${endHourAdjusted.toString().padStart(2, '0')}:${endMinuteAdjusted.toString().padStart(2, '0')}`;
        
        const capacity = method === 'pickup' ? 10 : 5;
        const remainingCapacity = Math.floor(Math.random() * (capacity + 1));
        const isAvailable = remainingCapacity > 0;
        
        slots.push({
          id: `${dateStr}-${startTime}`,
          startTime,
          endTime,
          date: dateStr,
          capacity,
          remainingCapacity,
          isAvailable,
          method: method as 'pickup' | 'delivery'
        });
      }
    }
    
    return slots;
  };

  const [allTimeSlots, setAllTimeSlots] = useState<TimeSlot[]>([]);

  useEffect(() => {
    const slots = generateTimeSlots(dateNavigation.currentDate, selectedMethod.type);
    setAllTimeSlots(slots);
    setSelectedSlot(null);
  }, [dateNavigation.currentDate, selectedMethod.type]);

  const filteredSlots = useMemo(() => {
    if (activeFilter === 'all') {
      return allTimeSlots;
    }

    const filter = timeFilters.find(f => f.id === activeFilter);
    if (!filter) return allTimeSlots;

    return allTimeSlots.filter(slot => {
      let hour = parseInt(slot.startTime.split(':')[0]);
      return hour >= filter.startHour && hour < filter.endHour;
    });
  }, [allTimeSlots, activeFilter, timeFilters]);

  const handleDateChange = (date: Date) => {
    setDateNavigation(prev => ({
      ...prev,
      currentDate: date
    }));
  };

  const handleSlotSelect = (slot: TimeSlot) => {
    setSelectedSlot(slot);
  };

  const handleConfirm = () => {
    if (selectedSlot) {
      // Format date for display
      const formattedDate = dateNavigation.currentDate.toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      });

      // Format time slot for display
      const formattedTimeSlot = `${selectedSlot.startTime} - ${selectedSlot.endTime}`;

      // Determine method label
      const methodLabel = selectedMethod.type === 'pickup' ? 'Self Pickup' : 'Home Delivery';

      navigate('/order-form', {
        state: {
          method: selectedMethod.type,
          methodLabel: methodLabel,
          timeSlot: formattedTimeSlot,
          date: formattedDate
        }
      });
    }
  };

  const selectedInfo: SelectedSlotInfo = {
    slot: selectedSlot,
    method: selectedMethod,
    date: dateNavigation.currentDate
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <OrderProgressIndicator className="mt-20" />

      <main className="pt-6 pb-16 px-5 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-2">
              Select Your Time Slot
            </h1>
            <p className="text-muted-foreground">
              Choose your preferred {selectedMethod.type} time from available slots
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <DateNavigator
                navigation={dateNavigation}
                onDateChange={handleDateChange}
              />

              <MethodConfirmation method={selectedMethod} />

              <TimeFilterBar
                filters={timeFilters}
                activeFilter={activeFilter}
                onFilterChange={setActiveFilter}
              />

              <TimeSlotGrid
                slots={filteredSlots}
                selectedSlot={selectedSlot}
                onSlotSelect={handleSlotSelect}
              />
            </div>

            <div className="lg:col-span-1">
              <div className="sticky top-28">
                <SelectedSlotSummary
                  selectedInfo={selectedInfo}
                  onConfirm={handleConfirm}
                />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default TimeSlotSelection;