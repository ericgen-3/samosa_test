import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Header from '../../components/ui/Header';
import OrderProgressIndicator from '../../components/ui/OrderProgressIndicator';
import ContextualProductAccess from '../../components/ui/ContextualProductAccess';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';
import CustomerDetailsForm from './components/CustomerDetailsForm';
import QuantitySelector from './components/QuantitySelector';
import OrderSummaryPanel from './components/OrderSummaryPanel';
import { OrderFormData, OrderFormErrors, OrderSummary, ValidationRule } from './types';

const OrderForm = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Get order context from previous steps
  const orderContext = location.state as {
    method?: 'pickup' | 'delivery';
    methodLabel?: string;
    timeSlot?: string;
    date?: string;
  } || {};

  const [formData, setFormData] = useState<OrderFormData>({
    customerName: '',
    location: '',
    phoneNumber: '',
    quantity: 5,
    notes: ''
  });

  const [errors, setErrors] = useState<OrderFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessAnimation, setShowSuccessAnimation] = useState(false);

  // Pricing configuration - Swiss Pricing
  const PRICE_PER_UNIT = 8.50; // CHF per samosa
  const DELIVERY_FEE = orderContext.method === 'delivery' ? 5.00 : 0; // CHF delivery fee

  // Redirect if no order context
  useEffect(() => {
    if (!orderContext.method || !orderContext.timeSlot) {
      navigate('/method-selection', { replace: true });
    }
  }, [orderContext, navigate]);

  // Calculate order summary
  const orderSummary: OrderSummary = {
    method: orderContext.method || 'pickup',
    methodLabel: orderContext.methodLabel || 'Self Pickup',
    timeSlot: orderContext.timeSlot || '',
    date: orderContext.date || '',
    quantity: formData.quantity,
    pricePerUnit: PRICE_PER_UNIT,
    subtotal: formData.quantity * PRICE_PER_UNIT,
    deliveryFee: DELIVERY_FEE,
    total: (formData.quantity * PRICE_PER_UNIT) + DELIVERY_FEE
  };

  // Validation function
  const validateField = (field: keyof OrderFormData): string | undefined => {
    const value = formData[field];

    const validationRules: Record<keyof OrderFormData, ValidationRule[]> = {
      customerName: [
        { required: true, message: 'Name is required' },
        { minLength: 2, message: 'Name must be at least 2 characters' },
        { maxLength: 100, message: 'Name must not exceed 100 characters' }
      ],
      phoneNumber: [
        { required: true, message: 'Phone number is required' },
        { pattern: /^(\+41|0)[1-9]\d{1,2}\s?\d{3}\s?\d{2}\s?\d{2}$/, message: 'Enter a valid Swiss phone number' }
      ],
      location: [
        { required: true, message: 'Location is required' },
        { minLength: 5, message: 'Please provide more specific location details' },
        { maxLength: 200, message: 'Location must not exceed 200 characters' }
      ],
      quantity: [
        { required: true, message: 'Quantity is required' },
        { min: 1, message: 'Minimum quantity is 1' },
        { max: 50, message: 'Maximum quantity is 50' }
      ],
      notes: [
        { maxLength: 500, message: 'Notes must not exceed 500 characters' }
      ]
    };

    const rules = validationRules[field];
    if (!rules) return undefined;

    for (const rule of rules) {
      if (rule.required && !value) {
        return rule.message;
      }

      if (rule.minLength && typeof value === 'string' && value.length < rule.minLength) {
        return rule.message;
      }

      if (rule.maxLength && typeof value === 'string' && value.length > rule.maxLength) {
        return rule.message;
      }

      if (rule.pattern && typeof value === 'string' && !rule.pattern.test(value)) {
        return rule.message;
      }

      if (rule.min !== undefined && typeof value === 'number' && value < rule.min) {
        return rule.message;
      }

      if (rule.max !== undefined && typeof value === 'number' && value > rule.max) {
        return rule.message;
      }

      if (rule.custom && !rule.custom(value)) {
        return rule.message;
      }
    }

    return undefined;
  };

  const handleFieldChange = (field: keyof OrderFormData, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const handleFieldValidation = (field: keyof OrderFormData) => {
    const error = validateField(field);
    setErrors(prev => ({ ...prev, [field]: error }));
  };

  const validateForm = (): boolean => {
    const newErrors: OrderFormErrors = {};
    let isValid = true;

    (Object.keys(formData) as Array<keyof OrderFormData>).forEach(field => {
      const error = validateField(field);
      if (error) {
        newErrors[field] = error;
        isValid = false;
      }
    });

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      // Scroll to first error
      const firstErrorField = Object.keys(errors)[0];
      if (firstErrorField) {
        const element = document.querySelector(`[name="${firstErrorField}"]`);
        element?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Generate mock order ID
      const orderId = `NSS-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;

      // Show success animation
      setShowSuccessAnimation(true);

      // Navigate to confirmation after animation
      setTimeout(() => {
        navigate('/order-confirmation', {
          state: {
            orderId,
            orderData: {
              ...formData,
              ...orderContext,
              ...orderSummary
            }
          }
        });
      }, 1500);

    } catch (error) {
      console.error('Order submission failed:', error);
      setErrors({ customerName: 'Failed to process order. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBack = () => {
    navigate('/time-slot-selection', { state: orderContext });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <OrderProgressIndicator className="mt-20" />

      <main className="pt-6 pb-20 px-5 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Page Header */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-3">
              <button
                onClick={handleBack}
                className="p-2 rounded-lg hover:bg-muted transition-colors duration-base"
                aria-label="Go back"
              >
                <Icon name="ArrowLeft" size={20} />
              </button>
              <div>
                <h1 className="text-2xl font-bold text-foreground">Complete Your Order</h1>
                <p className="text-sm text-muted-foreground mt-1">
                  Choose your quantity and confirm delivery details
                </p>
              </div>
            </div>
          </div>

          {/* Main Content Grid */}
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left Column - Form */}
            <div className="lg:col-span-2 space-y-8">
              {/* Quantity Selector - First Priority */}
              <div className="bg-card border border-border rounded-lg p-6">
                <QuantitySelector
                  value={formData.quantity}
                  onChange={(value) => handleFieldChange('quantity', value)}
                  min={1}
                  max={50}
                  pricePerUnit={PRICE_PER_UNIT}
                  disabled={isSubmitting}
                  error={errors.quantity}
                />
              </div>

              {/* Customer Details Form */}
              <div className="bg-card border border-border rounded-lg p-6">
                <CustomerDetailsForm
                  formData={formData}
                  errors={errors}
                  onChange={handleFieldChange}
                  onValidate={handleFieldValidation}
                />
              </div>

              {/* Ingredient Information Link */}
              <div className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-start gap-3">
                  <Icon name="Info" size={20} className="text-primary mt-0.5" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground mb-2">
                      Want to know what goes into our samosas?
                    </p>
                    <ContextualProductAccess variant="link" />
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Order Summary */}
            <div className="lg:col-span-1">
              <div className="sticky top-28 space-y-6">
                <OrderSummaryPanel summary={orderSummary} />

                {/* Action Buttons */}
                <div className="space-y-3">
                  <Button
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                    loading={isSubmitting}
                    fullWidth
                    variant="default"
                    size="lg"
                    iconName="Lock"
                    iconPosition="left"
                  >
                    {isSubmitting ? 'Processing Order...' : 'Secure Allocation'}
                  </Button>

                  <Button
                    onClick={handleBack}
                    disabled={isSubmitting}
                    fullWidth
                    variant="outline"
                    size="lg"
                    iconName="ArrowLeft"
                    iconPosition="left"
                  >
                    Back to Time Slots
                  </Button>
                </div>

                {/* Payment Info */}
                <div className="bg-muted/50 rounded-lg p-4 border border-border">
                  <div className="flex items-start gap-3">
                    <Icon name="CreditCard" size={18} className="text-primary mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-foreground mb-1">
                        Payment on Confirmation
                      </p>
                      <p className="text-xs text-muted-foreground">
                        You will receive payment instructions via email after order confirmation. We accept bank transfers and major credit cards.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Success Animation Overlay */}
      {showSuccessAnimation && (
        <div className="fixed inset-0 bg-foreground/80 z-300 flex items-center justify-center">
          <div className="bg-card rounded-lg p-8 shadow-warm-lg max-w-md mx-4 text-center">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-success/10 flex items-center justify-center animate-breathing">
              <Icon name="CheckCircle" size={48} className="text-success" />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-2">Order Confirmed!</h2>
            <p className="text-sm text-muted-foreground">
              Redirecting to confirmation page...
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderForm;