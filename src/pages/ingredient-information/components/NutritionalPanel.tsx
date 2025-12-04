import Icon from '../../../components/AppIcon';
import { NutritionalInfo } from '../types';

interface NutritionalPanelProps {
  nutrition: NutritionalInfo;
}

const NutritionalPanel = ({ nutrition }: NutritionalPanelProps) => {
  const nutritionItems = [
    { label: 'Calories', value: `${nutrition.calories} kcal`, icon: 'Flame' },
    { label: 'Protein', value: nutrition.protein, icon: 'Dumbbell' },
    { label: 'Carbohydrates', value: nutrition.carbohydrates, icon: 'Wheat' },
    { label: 'Fat', value: nutrition.fat, icon: 'Droplet' },
    { label: 'Fiber', value: nutrition.fiber, icon: 'Leaf' },
    { label: 'Sodium', value: nutrition.sodium, icon: 'Sparkles' },
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
          <Icon name="Activity" size={20} className="text-primary" />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-foreground">Nutritional Information</h2>
          <p className="text-sm text-muted-foreground">Per samosa serving</p>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {nutritionItems.map((item) => (
          <div
            key={item.label}
            className="flex items-center gap-3 p-4 bg-muted/50 rounded-lg border border-border"
          >
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Icon name={item.icon} size={18} className="text-primary" />
            </div>
            <div>
              <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider">
                {item.label}
              </p>
              <p className="text-base font-semibold text-foreground mt-0.5">
                {item.value}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 pt-6 border-t border-border">
        <div className="flex items-start gap-3 p-4 bg-muted/50 rounded-lg">
          <Icon name="Info" size={18} className="text-primary mt-0.5" />
          <div>
            <p className="text-sm font-medium text-foreground mb-1">Nutritional Note</p>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Values are approximate and may vary based on specific ingredients and preparation methods. For detailed nutritional counseling, please consult with a healthcare professional.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NutritionalPanel;