import { useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import Icon from '../AppIcon';

interface ProgressStep {
  path: string;
  label: string;
  icon: string;
}

interface OrderProgressIndicatorProps {
  className?: string;
}

const OrderProgressIndicator = ({ className = '' }: OrderProgressIndicatorProps) => {
  const location = useLocation();

  const steps: ProgressStep[] = [
    { path: '/method-selection', label: 'Method', icon: 'MapPin' },
    { path: '/time-slot-selection', label: 'Time Slot', icon: 'Clock' },
    { path: '/order-form', label: 'Details', icon: 'FileText' },
    { path: '/order-confirmation', label: 'Confirm', icon: 'CheckCircle' },
  ];

  const currentStepIndex = useMemo(() => {
    return steps.findIndex(step => step.path === location.pathname);
  }, [location.pathname, steps]);

  const shouldShowProgress = currentStepIndex !== -1;

  if (!shouldShowProgress) {
    return null;
  }

  return (
    <div className={`bg-card border-b border-border ${className}`}>
      {/* Desktop Progress Bar */}
      <div className="hidden md:block px-8 py-4">
        <div className="flex items-center justify-between max-w-3xl mx-auto">
          {steps.map((step, index) => {
            const isCompleted = index < currentStepIndex;
            const isCurrent = index === currentStepIndex;
            const isUpcoming = index > currentStepIndex;

            return (
              <div key={step.path} className="flex items-center flex-1">
                <div className="flex flex-col items-center gap-2 flex-1">
                  {/* Step Circle */}
                  <div
                    className={`
                      w-10 h-10 rounded-full flex items-center justify-center
                      transition-all duration-base
                      ${isCompleted 
                        ? 'bg-success text-success-foreground shadow-warm-md' 
                        : isCurrent
                        ? 'bg-primary text-primary-foreground shadow-warm-md animate-breathing'
                        : 'bg-muted text-muted-foreground'
                      }
                    `}
                  >
                    {isCompleted ? (
                      <Icon name="Check" size={20} strokeWidth={3} />
                    ) : (
                      <Icon name={step.icon} size={20} />
                    )}
                  </div>

                  {/* Step Label */}
                  <span
                    className={`
                      text-xs font-medium font-mono uppercase tracking-wider
                      transition-colors duration-base
                      ${isCurrent ? 'text-foreground' : 'text-muted-foreground'}
                    `}
                  >
                    {step.label}
                  </span>
                </div>

                {/* Connector Line */}
                {index < steps.length - 1 && (
                  <div className="flex-1 h-0.5 mx-2 relative">
                    <div className="absolute inset-0 bg-muted" />
                    <div
                      className={`
                        absolute inset-0 bg-success transition-all duration-slow
                        ${isCompleted ? 'w-full' : 'w-0'}
                      `}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Mobile Step Counter */}
      <div className="md:hidden px-5 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-warm-md">
              <Icon name={steps[currentStepIndex].icon} size={16} />
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider">
                Step {currentStepIndex + 1} of {steps.length}
              </span>
              <span className="text-sm font-semibold text-foreground">
                {steps[currentStepIndex].label}
              </span>
            </div>
          </div>

          {/* Progress Dots */}
          <div className="flex items-center gap-1.5">
            {steps.map((_, index) => (
              <div
                key={index}
                className={`
                  w-2 h-2 rounded-full transition-all duration-base
                  ${index <= currentStepIndex 
                    ? 'bg-primary w-6' :'bg-muted'
                  }
                `}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderProgressIndicator;