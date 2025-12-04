import { useState, useEffect } from 'react';
import Icon from '../AppIcon';

interface InventoryStatus {
  isMarketOpen: boolean;
  inventoryLevel: number;
  maxCapacity: number;
  lastUpdated: Date;
}

interface InventoryStatusIndicatorProps {
  className?: string;
  onStatusChange?: (status: InventoryStatus) => void;
}

const InventoryStatusIndicator = ({ 
  className = '',
  onStatusChange 
}: InventoryStatusIndicatorProps) => {
  const [status, setStatus] = useState<InventoryStatus>({
    isMarketOpen: true,
    inventoryLevel: 850,
    maxCapacity: 1000,
    lastUpdated: new Date(),
  });

  const [isExpanded, setIsExpanded] = useState(false);

  const inventoryPercentage = (status.inventoryLevel / status.maxCapacity) * 100;
  const isLowStock = inventoryPercentage < 30;
  const isCriticalStock = inventoryPercentage < 10;

  useEffect(() => {
    if (onStatusChange) {
      onStatusChange(status);
    }
  }, [status, onStatusChange]);

  const getStatusColor = () => {
    if (!status.isMarketOpen) return 'text-muted-foreground';
    if (isCriticalStock) return 'text-error';
    if (isLowStock) return 'text-warning';
    return 'text-success';
  };

  const getStatusBgColor = () => {
    if (!status.isMarketOpen) return 'bg-muted';
    if (isCriticalStock) return 'bg-error/10';
    if (isLowStock) return 'bg-warning/10';
    return 'bg-success/10';
  };

  const getStatusText = () => {
    if (!status.isMarketOpen) return 'Market Closed';
    if (isCriticalStock) return 'Critical Stock';
    if (isLowStock) return 'Low Stock';
    return 'Available';
  };

  return (
    <div className={`relative ${className}`}>
      {/* Compact Status Badge */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className={`
          flex items-center gap-2 px-3 py-1.5 rounded-lg
          ${getStatusBgColor()}
          border border-border/50
          transition-all duration-base
          hover:shadow-warm-md
        `}
        aria-label="Inventory status"
        aria-expanded={isExpanded}
      >
        <div className={`w-2 h-2 rounded-full ${status.isMarketOpen ? 'animate-breathing' : ''}`}>
          <div className={`w-full h-full rounded-full ${getStatusColor().replace('text-', 'bg-')}`} />
        </div>
        <span className={`text-xs font-mono font-medium ${getStatusColor()}`}>
          {getStatusText()}
        </span>
        <Icon 
          name={isExpanded ? 'ChevronUp' : 'ChevronDown'} 
          size={14} 
          className={getStatusColor()}
        />
      </button>

      {/* Expanded Status Panel */}
      {isExpanded && (
        <div className="absolute top-full right-0 mt-2 w-72 bg-card border border-border rounded-lg shadow-warm-lg z-150 overflow-hidden">
          <div className="p-4 space-y-4">
            {/* Market Status */}
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-foreground">Market Status</span>
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${status.isMarketOpen ? 'bg-success' : 'bg-error'}`} />
                <span className={`text-sm font-mono ${status.isMarketOpen ? 'text-success' : 'text-error'}`}>
                  {status.isMarketOpen ? 'Open' : 'Closed'}
                </span>
              </div>
            </div>

            {/* Inventory Level */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-foreground">Inventory Level</span>
                <span className="text-sm font-mono text-muted-foreground">
                  {status.inventoryLevel} / {status.maxCapacity}
                </span>
              </div>

              {/* Progress Bar */}
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className={`
                    h-full transition-all duration-liquid
                    ${isCriticalStock 
                      ? 'bg-error' 
                      : isLowStock 
                      ? 'bg-warning' :'bg-success'
                    }
                  `}
                  style={{ width: `${inventoryPercentage}%` }}
                />
              </div>

              {/* Percentage */}
              <div className="flex items-center justify-between">
                <span className={`text-xs font-mono ${getStatusColor()}`}>
                  {inventoryPercentage.toFixed(1)}% Available
                </span>
                {isLowStock && (
                  <span className="text-xs font-medium text-warning flex items-center gap-1">
                    <Icon name="AlertTriangle" size={12} />
                    Low Stock Alert
                  </span>
                )}
              </div>
            </div>

            {/* Last Updated */}
            <div className="pt-3 border-t border-border">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Icon name="Clock" size={12} />
                <span>Updated {status.lastUpdated.toLocaleTimeString()}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InventoryStatusIndicator;