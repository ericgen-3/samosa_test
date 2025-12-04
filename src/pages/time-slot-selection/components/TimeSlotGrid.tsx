import Icon from '../../../components/AppIcon';
import { TimeSlot } from '../types';

interface TimeSlotGridProps {
  slots: TimeSlot[];
  selectedSlot: TimeSlot | null;
  onSlotSelect: (slot: TimeSlot) => void;
}

const TimeSlotGrid = ({ slots, selectedSlot, onSlotSelect }: TimeSlotGridProps) => {
  const getCapacityColor = (slot: TimeSlot): string => {
    if (!slot.isAvailable) return 'text-muted-foreground';
    const percentage = (slot.remainingCapacity / slot.capacity) * 100;
    if (percentage > 50) return 'text-success';
    if (percentage > 20) return 'text-warning';
    return 'text-error';
  };

  const getSlotStyles = (slot: TimeSlot): string => {
    if (!slot.isAvailable) {
      return 'bg-muted/50 border-muted cursor-not-allowed opacity-60';
    }
    if (selectedSlot?.id === slot.id) {
      return 'bg-primary text-primary-foreground border-primary shadow-warm-md';
    }
    return 'bg-card border-border hover:border-primary hover:shadow-warm-md cursor-pointer';
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-foreground">Available Time Slots</h3>
        <div className="flex items-center gap-4 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-success" />
            <span className="text-muted-foreground">High Availability</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-warning" />
            <span className="text-muted-foreground">Limited</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-error" />
            <span className="text-muted-foreground">Almost Full</span>
          </div>
        </div>
      </div>

      {slots.length === 0 ? (
        <div className="py-12 text-center">
          <Icon name="Calendar" size={48} className="text-muted-foreground mx-auto mb-4" />
          <p className="text-foreground font-medium mb-2">No slots available</p>
          <p className="text-sm text-muted-foreground">
            Please select a different date or method
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {slots.map((slot) => (
            <button
              key={slot.id}
              onClick={() => slot.isAvailable && onSlotSelect(slot)}
              disabled={!slot.isAvailable}
              className={`
                p-4 rounded-lg border-2 transition-all duration-base
                ${getSlotStyles(slot)}
              `}
            >
              <div className="flex items-center justify-between mb-3">
                <Icon 
                  name="Clock" 
                  size={20} 
                  className={selectedSlot?.id === slot.id ? 'text-primary-foreground' : 'text-primary'}
                />
                {selectedSlot?.id === slot.id && (
                  <Icon name="CheckCircle" size={20} className="text-primary-foreground" />
                )}
              </div>

              <div className={`text-lg font-bold mb-1 ${
                selectedSlot?.id === slot.id ? 'text-primary-foreground' : 'text-foreground'
              }`}>
                {slot.startTime}
              </div>

              <div className={`text-sm font-mono mb-3 ${
                selectedSlot?.id === slot.id ? 'text-primary-foreground/80' : 'text-muted-foreground'
              }`}>
                to {slot.endTime}
              </div>

              {slot.isAvailable && (
                <div className="pt-3 border-t border-current/20">
                  <div className="flex items-center justify-between text-xs">
                    <span className={selectedSlot?.id === slot.id ? 'text-primary-foreground/80' : 'text-muted-foreground'}>
                      Capacity
                    </span>
                    <span className={`font-mono font-medium ${
                      selectedSlot?.id === slot.id ? 'text-primary-foreground' : getCapacityColor(slot)
                    }`}>
                      {slot.remainingCapacity}/{slot.capacity}
                    </span>
                  </div>
                </div>
              )}

              {!slot.isAvailable && (
                <div className="pt-3 border-t border-current/20">
                  <span className="text-xs text-muted-foreground font-medium">
                    Unavailable
                  </span>
                </div>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default TimeSlotGrid;