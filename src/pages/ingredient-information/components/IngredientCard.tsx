import Icon from '../../../components/AppIcon';
import { Ingredient } from '../types';

interface IngredientCardProps {
  ingredient: Ingredient;
  isExpanded: boolean;
  onToggle: () => void;
}

const IngredientCard = ({ ingredient, isExpanded, onToggle }: IngredientCardProps) => {
  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'beef':
        return 'bg-error/10 border-error/20 text-error';
      case 'vegetable':
        return 'bg-success/10 border-success/20 text-success';
      case 'spice':
        return 'bg-warning/10 border-warning/20 text-warning';
      case 'wrapper':
        return 'bg-primary/10 border-primary/20 text-primary';
      default:
        return 'bg-muted border-border text-foreground';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'beef':
        return 'Beef';
      case 'vegetable':
        return 'Leaf';
      case 'spice':
        return 'Sparkles';
      case 'wrapper':
        return 'Package';
      default:
        return 'Circle';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden transition-all duration-base hover:shadow-warm-md">
      <button
        onClick={onToggle}
        className="w-full p-4 flex items-center justify-between text-left transition-colors duration-base hover:bg-muted/50"
        aria-expanded={isExpanded}
      >
        <div className="flex items-center gap-3 flex-1">
          <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${getCategoryColor(ingredient.category)}`}>
            <Icon name={getCategoryIcon(ingredient.category)} size={20} />
          </div>
          <div className="flex-1">
            <h3 className="text-base font-semibold text-foreground">{ingredient.name}</h3>
            <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider mt-0.5">
              {ingredient.category}
            </p>
          </div>
        </div>
        <Icon 
          name={isExpanded ? 'ChevronUp' : 'ChevronDown'} 
          size={20} 
          className="text-muted-foreground transition-transform duration-base"
        />
      </button>

      {isExpanded && (
        <div className="px-4 pb-4 space-y-3 border-t border-border pt-4">
          <div>
            <p className="text-sm text-foreground leading-relaxed">
              {ingredient.description}
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="flex items-start gap-2">
              <Icon name="MapPin" size={16} className="text-primary mt-0.5" />
              <div>
                <p className="text-xs font-medium text-foreground">Source</p>
                <p className="text-xs text-muted-foreground mt-0.5">{ingredient.source}</p>
              </div>
            </div>

            <div className="flex items-start gap-2">
              <Icon name="Heart" size={16} className="text-success mt-0.5" />
              <div>
                <p className="text-xs font-medium text-foreground">Nutritional Highlight</p>
                <p className="text-xs text-muted-foreground mt-0.5">{ingredient.nutritionalHighlight}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default IngredientCard;