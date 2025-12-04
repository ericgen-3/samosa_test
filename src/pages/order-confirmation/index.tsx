import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import OrderProgressIndicator from '../../components/ui/OrderProgressIndicator';
import OrderContextNavigation from '../../components/ui/OrderContextNavigation';
import OrderSuccessHeader from './components/OrderSuccessHeader';
import OrderDetailsCard from './components/OrderDetailsCard';
import NextStepsCard from './components/NextStepsCard';
import OrderTimeline from './components/OrderTimeline';
import type { OrderDetails } from './types';
import Icon from '../../components/AppIcon';


const OrderConfirmation = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [orderDetails, setOrderDetails] = useState<OrderDetails | null>(null);

  useEffect(() => {
    // Get order details from navigation state or generate mock data
    const stateOrder = location.state?.orderDetails;
    
    if (stateOrder) {
      setOrderDetails(stateOrder);
    } else {
      // Generate mock order details if not provided
      const mockOrder: OrderDetails = {
        orderId: 'ORD-2024-001',
        orderReference: 'NSS-' + Math.random().toString(36).substring(2, 10).toUpperCase(),
        method: 'pickup',
        timeSlot: 'Today, 2:00 PM - 2:30 PM',
        quantity: 12,
        totalAmount: 1200.00,
        customerName: 'John Kamau',
        customerEmail: 'john.kamau@email.com',
        customerPhone: '+254 712 345 678',
        location: 'NSS Main Store, Westlands, Nairobi',
        orderDate: new Date(),
        status: 'confirmed',
      };
      setOrderDetails(mockOrder);
    }

    // Scroll to top on mount
    window.scrollTo(0, 0);
  }, [location.state]);

  if (!orderDetails) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="pt-20">
          <OrderProgressIndicator />
          <div className="flex items-center justify-center min-h-[60vh]">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
              <p className="text-muted-foreground">Loading order details...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-24 pb-20 px-5 lg:px-8">
        <div className="max-w-4xl mx-auto space-y-8">
          <OrderSuccessHeader 
            orderId={orderDetails.orderId} 
            orderReference={orderDetails.orderReference} 
          />

          {/* Order Summary Card */}
          <OrderDetailsCard order={orderDetails} />

          {/* Payment Information */}
          <div className="bg-card border border-border rounded-lg p-6 shadow-warm-md">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                <Icon name="CreditCard" size={24} className="text-accent" />
              </div>
              <div className="flex-1">
                <h3 className="text-base font-semibold text-foreground mb-3">
                  Payment Instructions
                </h3>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <p>
                    Total Amount: <span className="font-bold text-foreground">CHF {orderDetails.totalAmount.toLocaleString('de-CH', { minimumFractionDigits: 2 })}</span>
                  </p>
                  <p>We accept:</p>
                  <ul className="list-disc list-inside space-y-1 ml-2">
                    <li>TWINT - Instant payment via Swiss mobile payment</li>
                    <li>Bank Transfer - Details sent via email</li>
                    <li>Cash on Delivery - Available for Zurich area</li>
                  </ul>
                  <p className="pt-2 text-xs">
                    Payment instructions have been sent to your email address.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Order Timeline */}
          <OrderTimeline />

          {/* Next Steps */}
          <NextStepsCard orderId={orderDetails.orderId} />

          {/* Context Navigation */}
          <OrderContextNavigation
            orderId={orderDetails.orderId}
            showInvoice={true}
            showTracking={false}
          />
        </div>
      </main>

      <footer className="py-6 px-5 lg:px-8 border-t border-border">
        <div className="max-w-4xl mx-auto text-center text-sm text-muted-foreground">
          <p>© 2024 Samosa Express. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default OrderConfirmation;