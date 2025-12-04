import Icon from '../../../components/AppIcon';
import { AllergenInfo } from '../types';

interface AllergenWarningsProps {
  allergens: AllergenInfo[];
}

const AllergenWarnings = ({ allergens }: AllergenWarningsProps) => {
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high':
        return 'bg-error/10 border-error/20 text-error';
      case 'medium':
        return 'bg-warning/10 border-warning/20 text-warning';
      case 'low':
        return 'bg-muted border-border text-muted-foreground';
      default:
        return 'bg-muted border-border text-foreground';
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'high':
        return 'AlertTriangle';
      case 'medium':
        return 'AlertCircle';
      case 'low':
        return 'Info';
      default:
        return 'Info';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-lg bg-warning/10 flex items-center justify-center">
          <Icon name="AlertTriangle" size={20} className="text-warning" />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-foreground">Allergen Information</h2>
          <p className="text-sm text-muted-foreground">Important dietary considerations</p>
        </div>
      </div>

      <div className="space-y-3">
        {allergens.map((allergen) => (
          <div
            key={allergen.id}
            className={`flex items-start gap-3 p-4 rounded-lg border ${getSeverityColor(allergen.severity)}`}
          >
            <Icon name={getSeverityIcon(allergen.severity)} size={20} className="mt-0.5" />
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <p className="text-sm font-semibold text-foreground">{allergen.name}</p>
                <span className="text-xs font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-background/50">
                  {allergen.severity}
                </span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {allergen.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 pt-6 border-t border-border">
        <div className="flex items-start gap-3 p-4 bg-muted/50 rounded-lg">
          <Icon name="HelpCircle" size={18} className="text-primary mt-0.5" />
          <div>
            <p className="text-sm font-medium text-foreground mb-1">Have Questions?</p>
            <p className="text-xs text-muted-foreground">
              If you have specific dietary concerns or allergies, please contact our team before placing your order. We're here to help ensure your safety.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AllergenWarnings;