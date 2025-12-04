import Icon from '../../../components/AppIcon';

interface OrderSuccessHeaderProps {
  orderId: string;
  orderReference: string;
}

const OrderSuccessHeader = ({ orderId, orderReference }: OrderSuccessHeaderProps) => {
  return (
    <div className="text-center space-y-4">
      {/* Success Icon */}
      <div className="flex justify-center">
        <div className="w-20 h-20 rounded-full bg-success/10 flex items-center justify-center animate-breathing">
          <Icon name="CheckCircle" size={48} className="text-success" />
        </div>
      </div>

      {/* Success Message */}
      <div className="space-y-2">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground">
          Order Confirmed!
        </h1>
        <p className="text-lg text-muted-foreground">
          Your samosa order has been successfully placed
        </p>
      </div>

      {/* Order Reference */}
      <div className="inline-flex items-center gap-2 px-4 py-2 bg-card border border-border rounded-lg">
        <Icon name="Hash" size={16} className="text-primary" />
        <span className="text-sm font-mono text-foreground">
          Order ID: {orderReference}
        </span>
      </div>
    </div>
  );
};

export default OrderSuccessHeader;