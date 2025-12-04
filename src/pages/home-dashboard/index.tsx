import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import InventoryStatusIndicator from '../../components/ui/InventoryStatusIndicator';
import ContextualProductAccess from '../../components/ui/ContextualProductAccess';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';
import ScarcityTank from './components/ScarcityTank';
import MarketStatusBanner from './components/MarketStatusBanner';
import IngredientCard from './components/IngredientCard';
import JustSamosaLogo from './components/NSSLogo';
import type { InventoryStatus, Ingredient, MarketStatus } from './types';

const HomeDashboard = () => {
  const navigate = useNavigate();

  const [inventoryStatus, setInventoryStatus] = useState<InventoryStatus>({
    isMarketOpen: true,
    inventoryLevel: 850,
    maxCapacity: 1000,
    lastUpdated: new Date()
  });

  const [marketStatus] = useState<MarketStatus>({
    isOpen: true,
    openingTime: '08:00 AM',
    closingTime: '10:00 PM',
    nextRefillTime: new Date(Date.now() + 2 * 60 * 60 * 1000)
  });

  const ingredients: Ingredient[] = [
  {
    id: '1',
    name: 'Premium Beef Mixture',
    description: 'Locally sourced grass-fed beef, finely minced and seasoned with traditional Kenyan spices including cumin, coriander, and black pepper. Slow-cooked to perfection for maximum flavor.',
    category: 'protein',
    isGlutenFree: true,
    image: "https://images.unsplash.com/photo-1723086114122-68d658d8a202",
    alt: 'Close-up of seasoned ground beef mixture with visible spices and herbs in a stainless steel bowl'
  },
  {
    id: '2',
    name: 'Fresh Vegetable Medley',
    description: 'Crisp carrots, green peas, and sweet corn sourced from Nairobi farmers. Diced to perfect consistency and lightly sautéed to maintain crunch and nutritional value.',
    category: 'vegetable',
    isGlutenFree: true,
    image: "https://images.unsplash.com/photo-1630409346824-4f0e7b080087",
    alt: 'Colorful mix of diced carrots, green peas, and yellow corn kernels in a white ceramic bowl'
  },
  {
    id: '3',
    name: 'Aromatic Spice Blend',
    description: 'Signature blend of turmeric, garam masala, fresh ginger, and garlic. Each spice carefully measured to create the authentic Nairobi street samosa flavor profile.',
    category: 'spice',
    isGlutenFree: true,
    image: "https://images.unsplash.com/photo-1539821109642-3589812b0597",
    alt: 'Array of colorful ground spices in small wooden bowls including yellow turmeric, red paprika, and brown cumin'
  },
  {
    id: '4',
    name: 'Gluten-Free Wrapper',
    description: 'Specially crafted rice flour pastry wrapper that maintains the traditional crispy texture. Made fresh daily without any wheat or gluten-containing ingredients.',
    category: 'wrapper',
    isGlutenFree: true,
    image: "https://images.unsplash.com/photo-1587411767860-70f3b456da63",
    alt: 'Stack of thin, translucent rice flour pastry sheets on a wooden cutting board'
  }];


  useEffect(() => {
    const interval = setInterval(() => {
      setInventoryStatus((prev) => ({
        ...prev,
        lastUpdated: new Date()
      }));
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const handleStartOrder = () => {
    if (inventoryStatus.isMarketOpen && inventoryStatus.inventoryLevel > 0) {
      navigate('/method-selection');
    }
  };

  const inventoryPercentage = inventoryStatus.inventoryLevel / inventoryStatus.maxCapacity * 100;
  const isOrderingDisabled = !inventoryStatus.isMarketOpen || inventoryStatus.inventoryLevel === 0;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <Header />

      {/* Main Content */}
      <main className="pt-20">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-8 space-y-8">
          {/* Hero Section */}
          <div className="text-center space-y-6">
            <JustSamosaLogo size="lg" />
            
            <div className="max-w-2xl mx-auto space-y-3">
              <h2 className="text-3xl font-bold text-foreground">
                Authentic Kenyan Samosas in Zurich
              </h2>
              <p className="text-base text-muted-foreground">
                Experience genuine Kenyan street food, crafted with traditional recipes and delivered fresh to your door in Zurich.
              </p>
            </div>
          </div>

          {/* Market Status & Inventory Indicator */}
          <div className="flex items-center justify-between flex-wrap gap-4">
            <MarketStatusBanner status={marketStatus} className="flex-1 min-w-[300px]" />
            <InventoryStatusIndicator
              onStatusChange={setInventoryStatus}
              className="flex-shrink-0" />

          </div>

          {/* Scarcity Tank Section */}
          <div className="bg-card border border-border rounded-lg p-8 shadow-warm-lg">
            <div className="text-center mb-6">
              <h3 className="text-xl font-bold text-foreground mb-2">Live Inventory</h3>
              <p className="text-sm text-muted-foreground">
                Watch real-time samosa availability and order before they run out
              </p>
            </div>

            <ScarcityTank inventoryStatus={inventoryStatus} />

            {/* Order CTA */}
            <div className="mt-8 text-center space-y-4">
              <Button
                variant="default"
                size="lg"
                fullWidth
                disabled={isOrderingDisabled}
                onClick={handleStartOrder}
                iconName="ShoppingCart"
                iconPosition="left"
                className="max-w-md mx-auto h-12 text-sm">

                {isOrderingDisabled ?
                inventoryStatus.inventoryLevel === 0 ?
                'Sold Out - Check Back Soon' : 'Market Closed' : 'Start Order'}
              </Button>

              {inventoryPercentage < 20 && inventoryPercentage > 0 &&
              <div className="flex items-center justify-center gap-2 text-warning">
                  <Icon name="TrendingDown" size={16} />
                  <span className="text-sm font-medium">
                    Only {inventoryStatus.inventoryLevel} samosas remaining!
                  </span>
                </div>
              }
            </div>
          </div>

          {/* Ingredients Section */}
          <div className="space-y-6">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div>
                <h3 className="text-xl font-bold text-foreground mb-2">Premium Ingredients</h3>
                <p className="text-sm text-muted-foreground">
                  Traditional Kenyan recipes with locally sourced Swiss ingredients
                </p>
              </div>
              <ContextualProductAccess variant="button" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {ingredients.map((ingredient) =>
              <IngredientCard key={ingredient.id} ingredient={ingredient} />
              )}
            </div>
          </div>

          {/* Assembly Information */}
          <div className="bg-card border border-border rounded-lg p-6 shadow-warm-md">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Icon name="Info" size={24} className="text-primary" />
              </div>
              <div className="flex-1 space-y-3">
                <h4 className="text-base font-semibold text-foreground">
                  Traditional Kenyan Preparation
                </h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Each samosa is hand-folded using authentic Kenyan techniques passed down through generations. Our triangular pastries are filled with spiced vegetables or meat, sealed with precision, and deep-fried to golden perfection. Made fresh daily in our Zurich kitchen.
                </p>
                <div className="flex items-center gap-2 pt-2">
                  <Icon name="CheckCircle" size={16} className="text-success" />
                  <span className="text-xs font-mono text-success uppercase tracking-wider">
                    Certified Gluten-Free Facility
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Trust Signals */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center gap-3 p-4 bg-card border border-border rounded-lg">
              <Icon name="Award" size={24} className="text-primary" />
              <div>
                <p className="text-sm font-medium text-foreground">Zurich Certified</p>
                <p className="text-xs text-muted-foreground">Swiss Food Safety Standards</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-4 bg-card border border-border rounded-lg">
              <Icon name="Shield" size={24} className="text-success" />
              <div>
                <p className="text-sm font-medium text-foreground">Authentic Recipes</p>
                <p className="text-xs text-muted-foreground">Traditional Kenyan Methods</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-4 bg-card border border-border rounded-lg">
              <Icon name="Leaf" size={24} className="text-secondary" />
              <div>
                <p className="text-sm font-medium text-foreground">Fresh Daily</p>
                <p className="text-xs text-muted-foreground">Made in Zurich</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-card border-t border-border mt-16">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-8">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-3">
              <Icon name="MapPin" size={20} className="text-primary" />
              <span className="text-sm text-muted-foreground">
                Serving Zurich, Switzerland
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} Just Samosa. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>);

};

export default HomeDashboard;