import Icon from '../../../components/AppIcon';

interface MethodToggleProps {
  selectedMethod: 'pickup' | 'delivery' | null;
  onToggle: (method: 'pickup' | 'delivery') => void;
}

const MethodToggle = ({ selectedMethod, onToggle }: MethodToggleProps) => {
  return (
    <div className="bg-card border border-border rounded-lg p-2 inline-flex gap-2">
      <button
        onClick={() => onToggle('pickup')}
        className={`
          flex items-center gap-2 px-6 py-3 rounded-lg font-medium text-sm
          transition-all duration-base
          ${selectedMethod === 'pickup' ?'bg-primary text-primary-foreground shadow-warm-md' :'text-foreground hover:bg-muted'
          }
        `}
        aria-pressed={selectedMethod === 'pickup'}
      >
        <Icon name="Store" size={18} />
        <span>Self Pickup</span>
      </button>

      <button
        onClick={() => onToggle('delivery')}
        className={`
          flex items-center gap-2 px-6 py-3 rounded-lg font-medium text-sm
          transition-all duration-base
          ${selectedMethod === 'delivery' ?'bg-primary text-primary-foreground shadow-warm-md' :'text-foreground hover:bg-muted'
          }
        `}
        aria-pressed={selectedMethod === 'delivery'}
      >
        <Icon name="Truck" size={18} />
        <span>Courier Delivery</span>
      </button>
    </div>
  );
};

export default MethodToggle;