import Icon from '../../../components/AppIcon';
import { OrderSummary } from '../types';

interface OrderSummaryPanelProps {
  summary: OrderSummary;
  className?: string;
}

const OrderSummaryPanel = ({ summary, className = '' }: OrderSummaryPanelProps) => {
  return (
    <div className={`bg-card border border-border rounded-lg overflow-hidden ${className}`}>
      {/* Header */}
      <div className="bg-primary/10 px-6 py-4 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
            <Icon name="ShoppingCart" size={20} className="text-primary-foreground" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Order Summary</h3>
            <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider">
              Review your order
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 space-y-6">
        {/* Method & Time Slot */}
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <Icon 
              name={summary.method === 'pickup' ? 'Store' : 'Truck'} 
              size={18} 
              className="text-primary mt-0.5" 
            />
            <div className="flex-1">
              <p className="text-sm font-medium text-foreground">{summary.methodLabel}</p>
              <p className="text-xs text-muted-foreground mt-1">Fulfillment method</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Icon name="Calendar" size={18} className="text-primary mt-0.5" />
            <div className="flex-1">
              <p className="text-sm font-medium text-foreground">{summary.timeSlot}</p>
              <p className="text-xs text-muted-foreground mt-1">{summary.date}</p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border" />

        {/* Pricing Breakdown */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Quantity</span>
            <span className="text-sm font-mono font-medium text-foreground">
              {summary.quantity} samosas
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Price per unit</span>
            <span className="text-sm font-mono font-medium text-foreground">
              KES {summary.pricePerUnit.toLocaleString('en-KE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Subtotal</span>
            <span className="text-sm font-mono font-medium text-foreground">
              KES {summary.subtotal.toLocaleString('en-KE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
          </div>

          {summary.deliveryFee > 0 && (
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Delivery fee</span>
              <span className="text-sm font-mono font-medium text-foreground">
                KES {summary.deliveryFee.toLocaleString('en-KE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
            </div>
          )}
        </div>

        {/* Divider */}
        <div className="border-t border-border" />

        {/* Total */}
        <div className="bg-primary/10 rounded-lg p-4 border border-primary/20">
          <div className="flex items-center justify-between">
            <span className="text-base font-semibold text-foreground">Total Amount</span>
            <span className="text-xl font-bold font-mono text-primary">
              KES {summary.total.toLocaleString('en-KE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
          </div>
        </div>

        {/* Info Notice */}
        <div className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg border border-border">
          <Icon name="Info" size={16} className="text-primary mt-0.5" />
          <p className="text-xs text-muted-foreground">
            Payment will be processed upon order confirmation. You will receive an invoice via email.
          </p>
        </div>
      </div>
    </div>
  );
};

export default OrderSummaryPanel;