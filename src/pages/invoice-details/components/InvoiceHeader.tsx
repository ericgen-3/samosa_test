import Icon from '../../../components/AppIcon';
import type { InvoiceDetails } from '../types';

interface InvoiceHeaderProps {
  invoice: InvoiceDetails;
}

const InvoiceHeader = ({ invoice }: InvoiceHeaderProps) => {
  return (
    <div className="space-y-6">
      {/* Logo and Branding */}
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <svg 
            width="56" 
            height="56" 
            viewBox="0 0 48 48" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
          >
            <path 
              d="M24 4L44 14L44 34L24 44L4 34L4 14L24 4Z" 
              fill="var(--color-primary)"
            />
            <path 
              d="M24 12L36 18L36 30L24 36L12 30L12 18L24 12Z" 
              fill="var(--color-secondary)"
            />
            <circle cx="24" cy="24" r="4" fill="var(--color-accent)" />
          </svg>
          <div className="flex flex-col">
            <span className="text-2xl font-bold text-foreground leading-tight tracking-tight">
              NSS
            </span>
            <span className="text-sm font-mono text-muted-foreground uppercase tracking-wider">
              Nairobi Street Samosa
            </span>
          </div>
        </div>

        {/* Invoice Badge */}
        <div className="text-right">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-lg border border-primary/20">
            <Icon name="FileText" size={20} className="text-primary" />
            <span className="text-sm font-mono font-semibold text-primary uppercase tracking-wider">
              Invoice
            </span>
          </div>
        </div>
      </div>

      {/* Order Reference */}
      <div className="border-t border-b border-border py-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-1">
              Order Reference
            </p>
            <p className="text-lg font-mono font-semibold text-foreground">
              #{invoice.orderId}
            </p>
          </div>
          <div className="md:text-right">
            <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-1">
              Order Date
            </p>
            <p className="text-lg font-mono font-semibold text-foreground">
              {invoice.orderDate.toLocaleDateString('en-GB', {
                day: '2-digit',
                month: '2-digit',
                year: 'numeric'
              })}
            </p>
          </div>
        </div>
      </div>

      {/* Business Information */}
      <div className="bg-muted/50 rounded-lg p-4 border border-border">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-2">
              From
            </p>
            <div className="space-y-1">
              <p className="text-sm font-semibold text-foreground">
                Nairobi Street Samosa
              </p>
              <p className="text-sm text-muted-foreground">
                Kimathi Street, Nairobi CBD
              </p>
              <p className="text-sm text-muted-foreground">
                Nairobi, Kenya
              </p>
              <p className="text-sm text-muted-foreground font-mono">
                +254 712 345 678
              </p>
            </div>
          </div>
          <div className="md:text-right">
            <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-2">
              To
            </p>
            <div className="space-y-1">
              <p className="text-sm font-semibold text-foreground">
                {invoice.customerName}
              </p>
              {invoice.deliveryAddress && (
                <p className="text-sm text-muted-foreground">
                  {invoice.deliveryAddress}
                </p>
              )}
              <p className="text-sm text-muted-foreground font-mono">
                {invoice.customerPhone}
              </p>
              <p className="text-sm text-muted-foreground">
                {invoice.customerEmail}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InvoiceHeader;