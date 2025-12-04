import { useState } from 'react';
import Icon from '../../../components/AppIcon';
import { DateNavigation } from '../types';

interface DateNavigatorProps {
  navigation: DateNavigation;
  onDateChange: (date: Date) => void;
}

const DateNavigator = ({ navigation, onDateChange }: DateNavigatorProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const formatDate = (date: Date): string => {
    return date.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  const formatDisplayDate = (date: Date): string => {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (date.toDateString() === tomorrow.toDateString()) {
      return 'Tomorrow';
    }
    return date.toLocaleDateString('en-GB', {
      weekday: 'short',
      day: 'numeric',
      month: 'short'
    });
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      const newIndex = currentIndex - 1;
      setCurrentIndex(newIndex);
      onDateChange(navigation.availableDates[newIndex]);
    }
  };

  const handleNext = () => {
    if (currentIndex < navigation.availableDates.length - 1) {
      const newIndex = currentIndex + 1;
      setCurrentIndex(newIndex);
      onDateChange(navigation.availableDates[newIndex]);
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between gap-4">
        <button
          onClick={handlePrevious}
          disabled={currentIndex === 0}
          className="w-10 h-10 rounded-lg bg-muted hover:bg-muted/80 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center transition-all duration-base"
          aria-label="Previous date"
        >
          <Icon name="ChevronLeft" size={20} />
        </button>

        <div className="flex-1 text-center">
          <div className="text-2xl font-bold text-foreground mb-1">
            {formatDisplayDate(navigation.currentDate)}
          </div>
          <div className="text-sm font-mono text-muted-foreground">
            {formatDate(navigation.currentDate)}
          </div>
        </div>

        <button
          onClick={handleNext}
          disabled={currentIndex === navigation.availableDates.length - 1}
          className="w-10 h-10 rounded-lg bg-muted hover:bg-muted/80 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center transition-all duration-base"
          aria-label="Next date"
        >
          <Icon name="ChevronRight" size={20} />
        </button>
      </div>

      <div className="mt-4 flex items-center justify-center gap-2">
        {navigation.availableDates.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              setCurrentIndex(index);
              onDateChange(navigation.availableDates[index]);
            }}
            className={`w-2 h-2 rounded-full transition-all duration-base ${
              index === currentIndex ? 'bg-primary w-6' : 'bg-muted'
            }`}
            aria-label={`Go to date ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default DateNavigator;