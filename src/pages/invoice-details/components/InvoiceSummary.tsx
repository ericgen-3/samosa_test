import Icon from '../../../components/AppIcon';
import type { InvoiceDetails } from '../types';

interface InvoiceSummaryProps {
  invoice: InvoiceDetails;
}

const InvoiceSummary = ({ invoice }: InvoiceSummaryProps) => {
  return (
    <div className="space-y-6">
      {/* Fulfillment Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-muted/50 rounded-lg p-4 border border-border">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
              <Icon 
                name={invoice.fulfillmentMethod === 'pickup' ? 'Store' : 'Truck'} 
                size={20} 
                className="text-primary" 
              />
            </div>
            <div className="flex-1">
              <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-1">
                Fulfillment Method
              </p>
              <p className="text-sm font-semibold text-foreground capitalize">
                {invoice.fulfillmentMethod === 'pickup' ? 'Self Pickup' : 'Courier Delivery'}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-muted/50 rounded-lg p-4 border border-border">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center flex-shrink-0">
              <Icon name="Calendar" size={20} className="text-secondary" />
            </div>
            <div className="flex-1">
              <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-1">
                Scheduled Time
              </p>
              <p className="text-sm font-semibold text-foreground">
                {invoice.timeSlot}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Summary */}
      <div className="bg-card border border-border rounded-lg overflow-hidden">
        <div className="bg-muted/50 px-6 py-3 border-b border-border">
          <p className="text-xs font-mono font-semibold text-muted-foreground uppercase tracking-wider">
            Payment Summary
          </p>
        </div>
        <div className="p-6 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Subtotal</span>
            <span className="text-sm font-mono text-foreground">
              KES {invoice.subtotal.toLocaleString('en-KE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
          </div>

          {invoice.deliveryFee > 0 && (
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Delivery Fee</span>
              <span className="text-sm font-mono text-foreground">
                KES {invoice.deliveryFee.toLocaleString('en-KE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
            </div>
          )}

          <div className="pt-4 border-t border-border">
            <div className="flex items-center justify-between">
              <span className="text-lg font-semibold text-foreground">Total Amount</span>
              <span className="text-2xl font-mono font-bold text-primary">
                KES {invoice.total.toLocaleString('en-KE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
            </div>
          </div>

          {/* Payment Status */}
          <div className="pt-4 border-t border-border">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Payment Status</span>
              <div className={`
                inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono font-semibold uppercase tracking-wider
                ${invoice.paymentStatus === 'paid' ?'bg-success/10 text-success border border-success/20' 
                  : invoice.paymentStatus === 'pending' ?'bg-warning/10 text-warning border border-warning/20' :'bg-error/10 text-error border border-error/20'
                }
              `}>
                <div className={`w-2 h-2 rounded-full ${
                  invoice.paymentStatus === 'paid' ?'bg-success' 
                    : invoice.paymentStatus === 'pending' ?'bg-warning' :'bg-error'
                }`} />
                {invoice.paymentStatus}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Additional Notes */}
      {invoice.notes && (
        <div className="bg-muted/50 rounded-lg p-4 border border-border">
          <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-2">
            Order Notes
          </p>
          <p className="text-sm text-foreground">
            {invoice.notes}
          </p>
        </div>
      )}
    </div>
  );
};

export default InvoiceSummary;