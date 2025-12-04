import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import type { InvoiceActionsProps } from '../types';

const InvoiceActions = ({ orderId, onPrint, onDownload, onEmail }: InvoiceActionsProps) => {
  return (
    <div className="space-y-4">
      {/* Primary Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <Button
          variant="default"
          onClick={onPrint}
          iconName="Printer"
          iconPosition="left"
          fullWidth
        >
          Print Invoice
        </Button>

        <Button
          variant="outline"
          onClick={onDownload}
          iconName="Download"
          iconPosition="left"
          fullWidth
        >
          Download PDF
        </Button>

        <Button
          variant="secondary"
          onClick={onEmail}
          iconName="Mail"
          iconPosition="left"
          fullWidth
        >
          Email Receipt
        </Button>
      </div>

      {/* Support Information */}
      <div className="bg-muted/50 rounded-lg p-4 border border-border">
        <div className="flex items-start gap-3">
          <Icon name="HelpCircle" size={20} className="text-primary mt-0.5 flex-shrink-0" />
          <div className="flex-1">
            <p className="text-sm font-medium text-foreground mb-2">
              Need Help with Your Order?
            </p>
            <p className="text-xs text-muted-foreground mb-3">
              Our customer service team is available to assist you with any questions or concerns about your order.
            </p>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs">
                <Icon name="Phone" size={14} className="text-primary" />
                <span className="font-mono text-foreground">+254 712 345 678</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <Icon name="Mail" size={14} className="text-primary" />
                <span className="font-mono text-foreground">support@nairobissamosa.co.ke</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <Icon name="Clock" size={14} className="text-primary" />
                <span className="text-muted-foreground">Mon-Sat: 8:00 AM - 8:00 PM EAT</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Note */}
      <div className="text-center pt-4 border-t border-border">
        <p className="text-xs text-muted-foreground">
          This is an official invoice from Nairobi Street Samosa. Please retain this document for your records.
        </p>
        <p className="text-xs text-muted-foreground mt-2">
          Order Reference: <span className="font-mono font-semibold">#{orderId}</span>
        </p>
      </div>
    </div>
  );
};

export default InvoiceActions;