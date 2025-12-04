import { useEffect, useState } from 'react';
import Icon from '../../../components/AppIcon';
import type { TankLiquidState, InventoryStatus } from '../types';

interface ScarcityTankProps {
  inventoryStatus: InventoryStatus;
  className?: string;
}

const ScarcityTank = ({ inventoryStatus, className = '' }: ScarcityTankProps) => {
  const [liquidState, setLiquidState] = useState<TankLiquidState>({
    percentage: 0,
    color: '#8BAE66',
    isLowStock: false,
    isCriticalStock: false,
  });

  useEffect(() => {
    const percentage = (inventoryStatus.inventoryLevel / inventoryStatus.maxCapacity) * 100;
    const isLowStock = percentage < 20;
    const isCriticalStock = percentage < 10;

    setLiquidState({
      percentage,
      color: isCriticalStock ? '#EF4444' : isLowStock ? '#E67E22' : '#8BAE66',
      isLowStock,
      isCriticalStock,
    });
  }, [inventoryStatus]);

  return (
    <div className={`relative ${className}`}>
      {/* Tank Container */}
      <div className="relative w-full max-w-md mx-auto">
        {/* Tank Frame */}
        <div className="relative h-96 bg-card border-4 border-primary rounded-lg overflow-hidden shadow-warm-lg">
          {/* Measurement Lines */}
          <div className="absolute inset-0 pointer-events-none">
            {[25, 50, 75].map((mark) => (
              <div
                key={mark}
                className="absolute left-0 right-0 border-t border-border/30"
                style={{ top: `${100 - mark}%` }}
              >
                <span className="absolute right-4 -top-2 text-xs font-mono text-muted-foreground">
                  {mark}%
                </span>
              </div>
            ))}
          </div>

          {/* Liquid Fill */}
          <div
            className="absolute bottom-0 left-0 right-0 transition-all duration-liquid"
            style={{
              height: `${liquidState.percentage}%`,
              backgroundColor: liquidState.color,
              opacity: 0.8,
            }}
          >
            {/* Liquid Wave Animation */}
            <div
              className="absolute inset-0 animate-breathing"
              style={{
                background: `linear-gradient(180deg, transparent 0%, ${liquidState.color} 100%)`,
              }}
            />
          </div>

          {/* Stock Level Indicator */}
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
            <div className="flex items-center gap-2 bg-card/90 backdrop-blur-sm px-3 py-2 rounded-lg border border-border">
              <Icon
                name={liquidState.isCriticalStock ? 'AlertTriangle' : 'Droplets'}
                size={20}
                className={liquidState.isCriticalStock ? 'text-error' : 'text-primary'}
              />
              <span className="text-sm font-mono font-medium text-foreground">
                {inventoryStatus.inventoryLevel} / {inventoryStatus.maxCapacity}
              </span>
            </div>
          </div>
        </div>

        {/* Tank Base */}
        <div className="mt-4 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-card border border-border rounded-lg">
            <Icon name="TrendingUp" size={16} className="text-primary" />
            <span className="text-sm font-mono text-muted-foreground">
              Live Inventory
            </span>
          </div>
        </div>

        {/* Stock Alerts */}
        {liquidState.isLowStock && (
          <div className="mt-4 p-4 bg-warning/10 border border-warning/20 rounded-lg">
            <div className="flex items-start gap-3">
              <Icon name="AlertCircle" size={20} className="text-warning mt-0.5" />
              <div>
                <p className="text-sm font-medium text-foreground">
                  {liquidState.isCriticalStock ? 'Critical Stock Level' : 'Low Stock Alert'}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  {liquidState.isCriticalStock
                    ? 'Only a few samosas remaining. Order now before they run out!'
                    : 'Stock running low. Secure your order while supplies last.'}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ScarcityTank;