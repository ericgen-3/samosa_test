import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import OrderProgressIndicator from '../../components/ui/OrderProgressIndicator';
import InventoryStatusIndicator from '../../components/ui/InventoryStatusIndicator';
import ContextualProductAccess from '../../components/ui/ContextualProductAccess';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';
import MethodCard from './components/MethodCard';
import LocationInfo from './components/LocationInfo';
import MethodToggle from './components/MethodToggle';
import { DeliveryMethod, LocationDetails, MethodSelectionState } from './types';

const MethodSelection = () => {
  const navigate = useNavigate();
  
  const [state, setState] = useState<MethodSelectionState>({
    selectedMethod: null,
    isLoading: false,
    error: null,
  });

  const deliveryMethods: DeliveryMethod[] = [
    {
      id: 'pickup',
      name: 'Self Pickup',
      icon: 'Store',
      description: 'Collect your samosas from our Zurich location',
      estimatedTime: '15-30 minutes',
      cost: 0,
      availability: true,
      details: [
        'No delivery charges',
        'Flexible pickup times',
        'Fresh and hot samosas',
        'Direct from our kitchen',
      ],
    },
    {
      id: 'delivery',
      name: 'Courier Delivery',
      icon: 'Truck',
      description: 'Get your samosas delivered to your doorstep',
      estimatedTime: '45-60 minutes',
      cost: 5.00,
      availability: true,
      details: [
        'Delivery within Zurich',
        'Contactless delivery available',
        'Real-time tracking',
        'Insulated packaging',
      ],
    },
  ];

  const locationDetails: Record<'pickup' | 'delivery', LocationDetails> = {
    pickup: {
      type: 'pickup',
      address: 'Just Samosa Kitchen, Bahnhofstrasse 42, 8001 Zürich, Switzerland',
      coordinates: {
        lat: 47.3769,
        lng: 8.5417,
      },
      operatingHours: 'Monday - Saturday: 10:00 AM - 8:00 PM\nSunday: 11:00 AM - 6:00 PM',
      contactNumber: '+41 43 123 4567',
      additionalInfo: [
        'Free parking available nearby',
        'Wheelchair accessible entrance',
        'Order ready notification via SMS',
        'Please bring your order confirmation',
      ],
    },
    delivery: {
      type: 'delivery',
      address: 'Delivery available across Zurich Metropolitan Area',
      coordinates: {
        lat: 47.3769,
        lng: 8.5417,
      },
      operatingHours: 'Monday - Saturday: 11:00 AM - 9:00 PM\nSunday: 12:00 PM - 7:00 PM',
      contactNumber: '+41 43 123 4568',
      additionalInfo: [
        'Minimum order: 5 samosas for delivery',
        'Delivery zones: Zurich City Center, Oerlikon, Altstetten, Seefeld, Wiedikon',
        'Additional charges may apply for areas beyond 10km',
        'Please ensure someone is available to receive the order',
      ],
    },
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleMethodSelect = (methodId: 'pickup' | 'delivery') => {
    setState(prev => ({
      ...prev,
      selectedMethod: methodId,
      error: null,
    }));
  };

  const handleContinue = () => {
    if (!state.selectedMethod) {
      setState(prev => ({
        ...prev,
        error: 'Please select a delivery method to continue',
      }));
      return;
    }

    setState(prev => ({ ...prev, isLoading: true }));

    setTimeout(() => {
      navigate('/time-slot-selection', {
        state: { method: state.selectedMethod },
      });
    }, 500);
  };

  const handleBack = () => {
    navigate('/home-dashboard');
  };

  return (
    <>
      <Helmet>
        <title>Select Delivery Method - Just Samosa</title>
        <meta 
          name="description" 
          content="Choose between self-pickup or courier delivery for your Just Samosa order in Zurich" 
        />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        <OrderProgressIndicator className="mt-20" />

        <main className="pt-6 pb-20 px-5 lg:px-8">
          <div className="max-w-6xl mx-auto space-y-8">
            {/* Page Header */}
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">
                  Select Delivery Method
                </h1>
                <p className="text-muted-foreground">
                  Choose how you&apos;d like to receive your samosas
                </p>
              </div>
              <InventoryStatusIndicator onStatusChange={() => {}} />
            </div>

            {/* Method Toggle - Mobile Only */}
            <div className="md:hidden flex justify-center">
              <MethodToggle 
                selectedMethod={state.selectedMethod}
                onToggle={handleMethodSelect}
              />
            </div>

            {/* Error Message */}
            {state.error && (
              <div className="bg-error/10 border border-error/20 rounded-lg p-4 flex items-start gap-3">
                <Icon name="AlertCircle" size={20} className="text-error mt-0.5 flex-shrink-0" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-error">{state.error}</p>
                </div>
              </div>
            )}

            {/* Method Selection Cards */}
            <div className="grid md:grid-cols-2 gap-6">
              {deliveryMethods.map((method) => (
                <MethodCard
                  key={method.id}
                  method={method}
                  isSelected={state.selectedMethod === method.id}
                  onSelect={handleMethodSelect}
                />
              ))}
            </div>

            {/* Location Information */}
            {state.selectedMethod && (
              <div className="animate-liquid">
                <LocationInfo location={locationDetails[state.selectedMethod]} />
              </div>
            )}

            {/* Product Information Access */}
            <div className="bg-muted/50 rounded-lg p-6 border border-border">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Icon name="Info" size={20} className="text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    Want to know what's inside?
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    View detailed ingredient information, allergen details, and our sourcing transparency.
                  </p>
                  <ContextualProductAccess variant="button" />
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-border">
              <Button
                variant="outline"
                onClick={handleBack}
                iconName="ArrowLeft"
                iconPosition="left"
                className="sm:w-auto"
              >
                Back to Home
              </Button>

              <Button
                variant="default"
                onClick={handleContinue}
                disabled={!state.selectedMethod}
                loading={state.isLoading}
                iconName="ArrowRight"
                iconPosition="right"
                fullWidth
                className="sm:flex-1"
              >
                Continue to Time Slots
              </Button>
            </div>

            {/* Help Section */}
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-start gap-3">
                <Icon name="HelpCircle" size={20} className="text-primary mt-0.5 flex-shrink-0" />
                <div className="flex-1">
                  <h4 className="text-sm font-semibold text-foreground mb-2">
                    Need help choosing?
                  </h4>
                  <p className="text-sm text-muted-foreground mb-3">
                    Self-pickup is perfect for quick orders and saves on delivery costs. 
                    Courier delivery is ideal when you can&apos;t make it to our location or want the convenience of doorstep service.
                  </p>
                  <button className="text-sm font-medium text-primary hover:text-primary/80 transition-colors duration-base">
                    Contact Support
                  </button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
};

export default MethodSelection;