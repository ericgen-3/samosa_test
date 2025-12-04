import { Link } from 'react-router-dom';
import Icon from '../AppIcon';

interface OrderContextNavigationProps {
  orderId?: string;
  showInvoice?: boolean;
  showTracking?: boolean;
  className?: string;
}

const OrderContextNavigation = ({ 
  orderId,
  showInvoice = true,
  showTracking = false,
  className = '' 
}: OrderContextNavigationProps) => {
  if (!orderId) {
    return null;
  }

  return (
    <div className={`bg-card border border-border rounded-lg p-6 ${className}`}>
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-success/10 flex items-center justify-center">
            <Icon name="CheckCircle" size={20} className="text-success" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Order Confirmed</h3>
            <p className="text-sm text-muted-foreground font-mono">#{orderId}</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid gap-3 sm:grid-cols-2">
          {showInvoice && (
            <Link
              to="/invoice-details"
              state={{ orderId }}
              className="flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground text-sm font-medium transition-all duration-base shadow-warm-md hover:shadow-warm-lg"
            >
              <Icon name="FileText" size={18} />
              <span>View Invoice</span>
            </Link>
          )}

          {showTracking && (
            <button
              className="flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-secondary hover:bg-secondary/90 text-secondary-foreground text-sm font-medium transition-all duration-base shadow-warm-md hover:shadow-warm-lg"
            >
              <Icon name="MapPin" size={18} />
              <span>Track Order</span>
            </button>
          )}
        </div>

        {/* Additional Actions */}
        <div className="pt-4 border-t border-border space-y-2">
          <Link
            to="/home-dashboard"
            className="flex items-center justify-center gap-2 px-4 py-2 rounded-lg hover:bg-muted text-foreground text-sm font-medium transition-all duration-base"
          >
            <Icon name="Home" size={16} />
            <span>Return to Home</span>
          </Link>

          <button
            className="flex items-center justify-center gap-2 px-4 py-2 rounded-lg hover:bg-muted text-foreground text-sm font-medium transition-all duration-base w-full"
          >
            <Icon name="Download" size={16} />
            <span>Download Receipt</span>
          </button>
        </div>

        {/* Help Section */}
        <div className="pt-4 border-t border-border">
          <div className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
            <Icon name="HelpCircle" size={18} className="text-primary mt-0.5" />
            <div className="flex-1">
              <p className="text-sm font-medium text-foreground mb-1">Need Help?</p>
              <p className="text-xs text-muted-foreground mb-2">
                Contact our support team for any questions about your order.
              </p>
              <button className="text-xs font-medium text-primary hover:text-primary/80 transition-colors duration-base">
                Contact Support
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderContextNavigation;