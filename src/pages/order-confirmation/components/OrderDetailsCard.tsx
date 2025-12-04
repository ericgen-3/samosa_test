import Icon from '../../../components/AppIcon';
import type { OrderDetails, OrderSummaryItem } from '../types';

interface OrderDetailsCardProps {
  order: OrderDetails;
}

const OrderDetailsCard = ({ order }: OrderDetailsCardProps) => {
  const summaryItems: OrderSummaryItem[] = [
    {
      label: 'Fulfillment Method',
      value: order.method === 'pickup' ? 'Self Pickup' : 'Courier Delivery',
      icon: order.method === 'pickup' ? 'Store' : 'Truck',
      highlight: true,
    },
    {
      label: 'Time Slot',
      value: order.timeSlot,
      icon: 'Clock',
    },
    {
      label: 'Quantity',
      value: `${order.quantity} samosas`,
      icon: 'Package',
    },
    {
      label: 'Total Amount',
      value: `KES ${order.totalAmount.toLocaleString('en-KE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      icon: 'DollarSign',
      highlight: true,
    },
  ];

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      {/* Header */}
      <div className="bg-primary/5 px-6 py-4 border-b border-border">
        <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
          <Icon name="FileText" size={20} className="text-primary" />
          Order Details
        </h2>
      </div>

      {/* Content */}
      <div className="p-6 space-y-6">
        {/* Order Summary */}
        <div className="space-y-3">
          {summaryItems.map((item, index) => (
            <div
              key={index}
              className={`
                flex items-center justify-between p-3 rounded-lg
                ${item.highlight ? 'bg-primary/5 border border-primary/20' : 'bg-muted/30'}
              `}
            >
              <div className="flex items-center gap-3">
                {item.icon && (
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${item.highlight ? 'bg-primary/10' : 'bg-muted'}`}>
                    <Icon name={item.icon} size={16} className={item.highlight ? 'text-primary' : 'text-muted-foreground'} />
                  </div>
                )}
                <span className="text-sm text-muted-foreground">{item.label}</span>
              </div>
              <span className={`text-sm font-semibold ${item.highlight ? 'text-primary' : 'text-foreground'}`}>
                {item.value}
              </span>
            </div>
          ))}
        </div>

        {/* Customer Information */}
        <div className="pt-4 border-t border-border space-y-3">
          <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider">
            Customer Information
          </h3>
          <div className="space-y-2">
            <div className="flex items-start gap-2">
              <Icon name="User" size={16} className="text-muted-foreground mt-0.5" />
              <div className="flex-1">
                <p className="text-xs text-muted-foreground">Name</p>
                <p className="text-sm font-medium text-foreground">{order.customerName}</p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Icon name="Mail" size={16} className="text-muted-foreground mt-0.5" />
              <div className="flex-1">
                <p className="text-xs text-muted-foreground">Email</p>
                <p className="text-sm font-medium text-foreground">{order.customerEmail}</p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Icon name="Phone" size={16} className="text-muted-foreground mt-0.5" />
              <div className="flex-1">
                <p className="text-xs text-muted-foreground">Phone</p>
                <p className="text-sm font-medium text-foreground">{order.customerPhone}</p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Icon name="MapPin" size={16} className="text-muted-foreground mt-0.5" />
              <div className="flex-1">
                <p className="text-xs text-muted-foreground">
                  {order.method === 'pickup' ? 'Pickup Location' : 'Delivery Address'}
                </p>
                <p className="text-sm font-medium text-foreground">{order.location}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Order Status */}
        <div className="pt-4 border-t border-border">
          <div className="flex items-center gap-3 p-4 bg-success/10 rounded-lg border border-success/20">
            <Icon name="CheckCircle" size={24} className="text-success" />
            <div className="flex-1">
              <p className="text-sm font-semibold text-foreground">Order Status</p>
              <p className="text-xs text-muted-foreground mt-1">
                Your order has been confirmed and inventory has been reserved
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetailsCard;