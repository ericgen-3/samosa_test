import Icon from '../../../components/AppIcon';

interface TimelineStep {
  label: string;
  description: string;
  icon: string;
  status: 'completed' | 'current' | 'upcoming';
}

const OrderTimeline = () => {
  const timelineSteps: TimelineStep[] = [
    {
      label: 'Order Placed',
      description: 'Your order has been confirmed',
      icon: 'CheckCircle',
      status: 'completed',
    },
    {
      label: 'Preparation',
      description: 'Samosas being freshly prepared',
      icon: 'Clock',
      status: 'current',
    },
    {
      label: 'Ready for Pickup',
      description: 'Available at your time slot',
      icon: 'Package',
      status: 'upcoming',
    },
    {
      label: 'Completed',
      description: 'Order fulfilled',
      icon: 'Star',
      status: 'upcoming',
    },
  ];

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      {/* Header */}
      <div className="bg-accent/5 px-6 py-4 border-b border-border">
        <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
          <Icon name="TrendingUp" size={20} className="text-accent" />
          Order Timeline
        </h2>
      </div>

      {/* Timeline */}
      <div className="p-6">
        <div className="space-y-4">
          {timelineSteps.map((step, index) => (
            <div key={index} className="flex gap-4">
              {/* Icon Column */}
              <div className="flex flex-col items-center">
                <div
                  className={`
                    w-10 h-10 rounded-full flex items-center justify-center
                    ${step.status === 'completed'
                      ? 'bg-success text-success-foreground'
                      : step.status === 'current' ?'bg-primary text-primary-foreground animate-breathing' :'bg-muted text-muted-foreground'
                    }
                  `}
                >
                  <Icon name={step.icon} size={20} />
                </div>
                {index < timelineSteps.length - 1 && (
                  <div
                    className={`
                      w-0.5 h-12 mt-2
                      ${step.status === 'completed' ? 'bg-success' : 'bg-muted'}
                    `}
                  />
                )}
              </div>

              {/* Content Column */}
              <div className="flex-1 pb-4">
                <p
                  className={`
                    text-sm font-semibold mb-1
                    ${step.status === 'current' ? 'text-primary' : 'text-foreground'}
                  `}
                >
                  {step.label}
                </p>
                <p className="text-xs text-muted-foreground">{step.description}</p>
                {step.status === 'current' && (
                  <div className="mt-2 inline-flex items-center gap-2 px-2 py-1 bg-primary/10 rounded text-xs font-medium text-primary">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary animate-breathing" />
                    In Progress
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OrderTimeline;