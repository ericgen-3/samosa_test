import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import type { Ingredient } from '../types';

interface IngredientCardProps {
  ingredient: Ingredient;
  className?: string;
}

const IngredientCard = ({ ingredient, className = '' }: IngredientCardProps) => {
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'protein':
        return 'Beef';
      case 'vegetable':
        return 'Carrot';
      case 'spice':
        return 'Sparkles';
      case 'wrapper':
        return 'Package';
      default:
        return 'Circle';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'protein':
        return 'text-error';
      case 'vegetable':
        return 'text-success';
      case 'spice':
        return 'text-warning';
      case 'wrapper':
        return 'text-secondary';
      default:
        return 'text-muted-foreground';
    }
  };

  return (
    <div className={`bg-card border border-border rounded-lg overflow-hidden shadow-warm-md hover:shadow-warm-lg transition-all duration-base ${className}`}>
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <Image
          src={ingredient.image}
          alt={ingredient.alt}
          className="w-full h-full object-cover transition-transform duration-base hover:scale-105"
        />
        {ingredient.isGlutenFree && (
          <div className="absolute top-3 right-3 bg-success text-success-foreground px-2 py-1 rounded-lg text-xs font-mono font-medium shadow-warm-md">
            Gluten-Free
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        {/* Header */}
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-lg font-semibold text-foreground">{ingredient.name}</h3>
          <div className={`p-2 rounded-lg bg-muted ${getCategoryColor(ingredient.category)}`}>
            <Icon name={getCategoryIcon(ingredient.category)} size={18} />
          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-muted-foreground leading-relaxed">
          {ingredient.description}
        </p>

        {/* Category Badge */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider">
            {ingredient.category}
          </span>
        </div>
      </div>
    </div>
  );
};

export default IngredientCard;