import Icon from '../../../components/AppIcon';
import { DeliveryMethod } from '../types';

interface MethodCardProps {
  method: DeliveryMethod;
  isSelected: boolean;
  onSelect: (methodId: 'pickup' | 'delivery') => void;
}

const MethodCard = ({ method, isSelected, onSelect }: MethodCardProps) => {
  const handleClick = () => {
    if (method.availability) {
      onSelect(method.id);
    }
  };

  return (
    <button
      onClick={handleClick}
      disabled={!method.availability}
      className={`
        relative w-full p-6 rounded-lg border-2 transition-all duration-base
        ${isSelected
          ? 'border-primary bg-primary/10 shadow-warm-lg'
          : method.availability
          ? 'border-border bg-card hover:border-primary/50 hover:shadow-warm-md'
          : 'border-border bg-muted opacity-60 cursor-not-allowed'
        }
      `}
      aria-label={`Select ${method.name} method`}
      aria-pressed={isSelected}
    >
      {/* Selection Indicator */}
      {isSelected && (
        <div className="absolute top-4 right-4 w-6 h-6 rounded-full bg-primary flex items-center justify-center">
          <Icon name="Check" size={16} className="text-primary-foreground" strokeWidth={3} />
        </div>
      )}

      {/* Method Icon */}
      <div className={`
        w-16 h-16 rounded-lg mx-auto mb-4 flex items-center justify-center
        ${isSelected ? 'bg-primary' : 'bg-muted'}
      `}>
        <Icon 
          name={method.icon} 
          size={32} 
          className={isSelected ? 'text-primary-foreground' : 'text-foreground'}
        />
      </div>

      {/* Method Name */}
      <h3 className="text-xl font-semibold text-foreground mb-2">
        {method.name}
      </h3>

      {/* Description */}
      <p className="text-sm text-muted-foreground mb-4">
        {method.description}
      </p>

      {/* Details Grid */}
      <div className="space-y-3 mb-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground flex items-center gap-2">
            <Icon name="Clock" size={16} />
            Estimated Time
          </span>
          <span className="font-medium text-foreground">{method.estimatedTime}</span>
        </div>

        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground flex items-center gap-2">
            <Icon name="DollarSign" size={16} />
            Cost
          </span>
          <span className="font-medium text-foreground">
            {method.cost === 0 ? 'Free' : `KES ${method.cost.toLocaleString()}`}
          </span>
        </div>
      </div>

      {/* Additional Details */}
      <div className="pt-4 border-t border-border">
        <ul className="space-y-2">
          {method.details.map((detail, index) => (
            <li key={index} className="flex items-start gap-2 text-xs text-muted-foreground">
              <Icon name="CheckCircle" size={14} className="text-success mt-0.5 flex-shrink-0" />
              <span>{detail}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Availability Badge */}
      {!method.availability && (
        <div className="absolute inset-0 flex items-center justify-center bg-foreground/80 rounded-lg">
          <div className="bg-error text-error-foreground px-4 py-2 rounded-lg font-medium text-sm">
            Currently Unavailable
          </div>
        </div>
      )}
    </button>
  );
};

export default MethodCard;