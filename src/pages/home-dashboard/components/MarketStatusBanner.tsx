import Icon from '../../../components/AppIcon';
import type { MarketStatus } from '../types';

interface MarketStatusBannerProps {
  status: MarketStatus;
  className?: string;
}

const MarketStatusBanner = ({ status, className = '' }: MarketStatusBannerProps) => {
  return (
    <div className={`bg-card border border-border rounded-lg p-6 shadow-warm-md ${className}`}>
      <div className="flex items-center justify-between flex-wrap gap-4">
        {/* Market Status */}
        <div className="flex items-center gap-3">
          <div
            className={`w-12 h-12 rounded-lg flex items-center justify-center ${
              status.isOpen ? 'bg-success/10' : 'bg-error/10'
            }`}
          >
            <Icon
              name={status.isOpen ? 'Store' : 'Lock'}
              size={24}
              className={status.isOpen ? 'text-success' : 'text-error'}
            />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">
              {status.isOpen ? 'Market Open' : 'Market Closed'}
            </h3>
            <p className="text-sm text-muted-foreground font-mono">
              {status.isOpen
                ? `Open until ${status.closingTime}`
                : `Opens at ${status.openingTime}`}
            </p>
          </div>
        </div>

        {/* Next Refill */}
        {status.isOpen && (
          <div className="flex items-center gap-3 px-4 py-2 bg-muted rounded-lg">
            <Icon name="Clock" size={20} className="text-primary" />
            <div>
              <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider">
                Next Refill
              </p>
              <p className="text-sm font-medium text-foreground">
                {status.nextRefillTime.toLocaleTimeString('en-KE', {
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MarketStatusBanner;