import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

interface NextStepsCardProps {
  orderId: string;
}

const NextStepsCard = ({ orderId }: NextStepsCardProps) => {
  const navigate = useNavigate();

  const handleViewInvoice = () => {
    navigate('/invoice-details', { state: { orderId } });
  };

  const handlePlaceAnotherOrder = () => {
    navigate('/home-dashboard');
  };

  const handleViewIngredients = () => {
    navigate('/ingredient-information');
  };

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      {/* Header */}
      <div className="bg-secondary/5 px-6 py-4 border-b border-border">
        <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
          <Icon name="ArrowRight" size={20} className="text-secondary" />
          Next Steps
        </h2>
      </div>

      {/* Content */}
      <div className="p-6 space-y-6">
        {/* Primary Actions */}
        <div className="space-y-3">
          <Button
            variant="default"
            fullWidth
            iconName="FileText"
            iconPosition="left"
            onClick={handleViewInvoice}
            className="justify-center"
          >
            View Invoice
          </Button>

          <Button
            variant="outline"
            fullWidth
            iconName="ShoppingCart"
            iconPosition="left"
            onClick={handlePlaceAnotherOrder}
            className="justify-center"
          >
            Place Another Order
          </Button>
        </div>

        {/* Information Cards */}
        <div className="space-y-3">
          {/* Preparation Info */}
          <div className="p-4 bg-primary/5 rounded-lg border border-primary/20">
            <div className="flex items-start gap-3">
              <Icon name="Clock" size={20} className="text-primary mt-0.5" />
              <div className="flex-1">
                <p className="text-sm font-semibold text-foreground mb-1">
                  Preparation Time
                </p>
                <p className="text-xs text-muted-foreground">
                  Your samosas will be freshly prepared for your selected time slot. We'll send you a notification when they're ready.
                </p>
              </div>
            </div>
          </div>

          {/* Ingredient Info */}
          <div className="p-4 bg-secondary/5 rounded-lg border border-secondary/20">
            <div className="flex items-start gap-3">
              <Icon name="Info" size={20} className="text-secondary mt-0.5" />
              <div className="flex-1">
                <p className="text-sm font-semibold text-foreground mb-2">
                  Ingredient Information
                </p>
                <p className="text-xs text-muted-foreground mb-3">
                  Learn more about our premium ingredients and preparation methods.
                </p>
                <Button
                  variant="ghost"
                  size="sm"
                  iconName="ExternalLink"
                  iconPosition="right"
                  onClick={handleViewIngredients}
                >
                  View Details
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Support */}
        <div className="pt-4 border-t border-border">
          <div className="flex items-start gap-3 p-4 bg-muted/30 rounded-lg">
            <Icon name="HelpCircle" size={20} className="text-accent mt-0.5" />
            <div className="flex-1">
              <p className="text-sm font-semibold text-foreground mb-1">
                Need Help?
              </p>
              <p className="text-xs text-muted-foreground mb-3">
                Contact our support team for any questions about your order or to make modifications.
              </p>
              <div className="flex flex-wrap gap-2">
                <Button variant="ghost" size="sm" iconName="Phone" iconPosition="left">
                  Call Support
                </Button>
                <Button variant="ghost" size="sm" iconName="Mail" iconPosition="left">
                  Email Us
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NextStepsCard;