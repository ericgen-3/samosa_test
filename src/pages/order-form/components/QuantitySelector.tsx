import { useState } from 'react';
import Icon from '../../../components/AppIcon';

interface QuantitySelectorProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  pricePerUnit: number;
  disabled?: boolean;
  error?: string;
}

const QuantitySelector = ({
  value,
  onChange,
  min = 1,
  max = 50,
  pricePerUnit,
  disabled = false,
  error
}: QuantitySelectorProps) => {
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [startValue, setStartValue] = useState(0);

  const handleSliderStart = (e: React.MouseEvent | React.TouchEvent) => {
    if (disabled) return;
    
    setIsDragging(true);
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    setStartX(clientX);
    setStartValue(value);
  };

  const handleSliderMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDragging || disabled) return;

    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const deltaX = clientX - startX;
    const sensitivity = 20; // pixels per unit change
    const newValue = Math.round(startValue + deltaX / sensitivity);
    
    if (newValue >= min && newValue <= max && newValue !== value) {
      onChange(newValue);
    }
  };

  const handleSliderEnd = () => {
    setIsDragging(false);
  };

  const handleQuickSelect = (amount: number) => {
    if (!disabled) {
      onChange(Math.min(Math.max(amount, min), max));
    }
  };

  const subtotal = value * pricePerUnit;
  const percentage = ((value - min) / (max - min)) * 100;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-foreground">
          How Many Samosas?
          <span className="text-error ml-1">*</span>
        </label>
        <span className="text-xs text-muted-foreground">
          Max: {max}
        </span>
      </div>

      {/* Interactive Slider Widget */}
      <div 
        className="relative bg-muted rounded-2xl p-6 border-2 border-border cursor-grab active:cursor-grabbing touch-none select-none"
        onMouseDown={handleSliderStart}
        onMouseMove={handleSliderMove}
        onMouseUp={handleSliderEnd}
        onMouseLeave={handleSliderEnd}
        onTouchStart={handleSliderStart}
        onTouchMove={handleSliderMove}
        onTouchEnd={handleSliderEnd}
      >
        {/* Visual Progress Bar */}
        <div className="absolute inset-x-6 top-6 h-2 bg-card rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-200"
            style={{ width: `${percentage}%` }}
          />
        </div>

        {/* Large Quantity Display */}
        <div className="text-center mt-6 mb-4">
          <div className="text-6xl font-bold text-foreground mb-2 tabular-nums">
            {value}
          </div>
          <p className="text-sm text-muted-foreground">
            {isDragging ? 'Drag to adjust' : 'Drag or tap below'}
          </p>
        </div>

        {/* Quick Select Buttons */}
        <div className="grid grid-cols-5 gap-2 mt-6">
          {[5, 10, 15, 20, 25].map((amount) => (
            <button
              key={amount}
              type="button"
              onClick={() => handleQuickSelect(amount)}
              disabled={disabled}
              className={`
                py-3 px-2 rounded-lg text-sm font-medium transition-all duration-200
                ${value === amount 
                  ? 'bg-primary text-primary-foreground shadow-warm-md' 
                  : 'bg-card text-foreground hover:bg-primary/10 hover:shadow-warm-sm'
                }
                ${disabled ? 'opacity-50 cursor-not-allowed' : 'active:scale-95'}
              `}
            >
              {amount}
            </button>
          ))}
        </div>

        {/* Instruction Text */}
        <div className="mt-4 text-center">
          <p className="text-xs text-muted-foreground">
            💡 Drag the area or tap numbers for quick selection
          </p>
        </div>
      </div>

      {/* Traditional Controls (Alternative) */}
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={() => onChange(Math.max(value - 1, min))}
          disabled={disabled || value <= min}
          className={`
            w-12 h-12 rounded-lg flex items-center justify-center
            transition-all duration-200
            ${disabled || value <= min
              ? 'bg-muted text-muted-foreground cursor-not-allowed'
              : 'bg-secondary hover:bg-secondary/90 text-secondary-foreground shadow-warm-md hover:shadow-warm-lg active:scale-95'
            }
          `}
          aria-label="Decrease quantity"
        >
          <Icon name="Minus" size={20} strokeWidth={2.5} />
        </button>

        <div className="flex-1">
          <input
            type="number"
            value={value}
            onChange={(e) => {
              const newValue = parseInt(e.target.value) || min;
              if (newValue >= min && newValue <= max) {
                onChange(newValue);
              }
            }}
            min={min}
            max={max}
            disabled={disabled}
            className={`
              w-full h-12 px-4 rounded-lg
              bg-card border-2 border-border
              text-center text-2xl font-bold text-foreground
              transition-all duration-200
              focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary
              disabled:opacity-50 disabled:cursor-not-allowed
              ${error ? 'border-error' : ''}
            `}
            aria-label="Quantity input"
          />
        </div>

        <button
          type="button"
          onClick={() => onChange(Math.min(value + 1, max))}
          disabled={disabled || value >= max}
          className={`
            w-12 h-12 rounded-lg flex items-center justify-center
            transition-all duration-200
            ${disabled || value >= max
              ? 'bg-muted text-muted-foreground cursor-not-allowed'
              : 'bg-secondary hover:bg-secondary/90 text-secondary-foreground shadow-warm-md hover:shadow-warm-lg active:scale-95'
            }
          `}
          aria-label="Increase quantity"
        >
          <Icon name="Plus" size={20} strokeWidth={2.5} />
        </button>
      </div>

      {/* Price Display */}
      <div className="bg-muted/50 rounded-lg p-4 border border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Icon name="DollarSign" size={18} className="text-primary" />
            <span className="text-sm font-medium text-foreground">Subtotal</span>
          </div>
          <div className="text-right">
            <div className="text-lg font-bold text-foreground">
              CHF {subtotal.toLocaleString('de-CH', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </div>
            <div className="text-xs text-muted-foreground">
              {value} × CHF {pricePerUnit.toLocaleString('de-CH', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </div>
          </div>
        </div>
      </div>

      {error && (
        <div className="flex items-center gap-2 text-sm text-error">
          <Icon name="AlertCircle" size={16} />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
};

export default QuantitySelector;