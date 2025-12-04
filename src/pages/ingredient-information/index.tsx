import { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import IngredientCard from './components/IngredientCard';
import AssemblyInstructions from './components/AssemblyInstructions';
import AllergenWarnings from './components/AllergenWarnings';
import CertificationBadges from './components/CertificationBadges';
import NutritionalPanel from './components/NutritionalPanel';
import { Ingredient, AssemblyStep, AllergenInfo, CertificationBadge, NutritionalInfo } from './types';

const IngredientInformation = () => {
  const [expandedIngredients, setExpandedIngredients] = useState<Set<string>>(new Set());

  const ingredients: Ingredient[] = [
    {
      id: '1',
      name: 'Premium Ground Beef',
      description: 'Locally sourced, grass-fed beef from Nairobi region farms. Lean ground beef provides high-quality protein and essential nutrients. Our beef is carefully selected for optimal flavor and texture in every samosa.',
      source: 'Nairobi Valley Farms, Kenya',
      nutritionalHighlight: 'High in protein, iron, and vitamin B12',
      category: 'beef',
    },
    {
      id: '2',
      name: 'Fresh Onions',
      description: 'Crisp white onions add sweetness and depth to the filling. Sourced daily from local Nairobi markets to ensure maximum freshness and flavor. Finely diced for perfect texture distribution.',
      source: 'Wakulima Market, Nairobi',
      nutritionalHighlight: 'Rich in antioxidants and vitamin C',
      category: 'vegetable',
    },
    {
      id: '3',
      name: 'Garden Tomatoes',
      description: 'Vine-ripened tomatoes provide natural acidity and moisture to balance the rich beef. Hand-selected for optimal ripeness and flavor. Adds vibrant color and fresh taste to every bite.',
      source: 'Limuru Highlands, Kenya',
      nutritionalHighlight: 'Excellent source of lycopene and vitamin A',
      category: 'vegetable',
    },
    {
      id: '4',
      name: 'Fresh Garlic',
      description: 'Aromatic garlic cloves crushed fresh daily. Adds robust flavor and natural antimicrobial properties. Our garlic is sourced from organic farms in the Kenyan highlands.',
      source: 'Organic Farms, Kiambu County',
      nutritionalHighlight: 'Contains allicin with health benefits',
      category: 'spice',
    },
    {
      id: '5',
      name: 'Fresh Ginger',
      description: 'Zesty ginger root adds warmth and complexity to the filling. Freshly grated to release maximum flavor and aroma. Known for digestive benefits and anti-inflammatory properties.',
      source: 'Meru County Farms, Kenya',
      nutritionalHighlight: 'Natural anti-inflammatory properties',
      category: 'spice',
    },
    {
      id: '6',
      name: 'Cumin Seeds',
      description: 'Whole cumin seeds toasted to release their earthy, warm flavor. Essential spice that defines the authentic samosa taste. Sourced from premium spice traders in Nairobi.',
      source: 'Nairobi Spice Market',
      nutritionalHighlight: 'Aids digestion and rich in iron',
      category: 'spice',
    },
    {
      id: '7',
      name: 'Coriander Powder',
      description: 'Ground coriander seeds provide citrusy, slightly sweet notes. Freshly ground to preserve aromatic oils. Complements the cumin perfectly in our signature spice blend.',
      source: 'Nairobi Spice Market',
      nutritionalHighlight: 'Contains antioxidants and fiber',
      category: 'spice',
    },
    {
      id: '8',
      name: 'Turmeric Powder',
      description: 'Golden turmeric adds vibrant color and earthy flavor. Known for its anti-inflammatory properties. Our turmeric is sourced from certified organic suppliers.',
      source: 'Organic Spice Suppliers, Kenya',
      nutritionalHighlight: 'Contains curcumin with health benefits',
      category: 'spice',
    },
    {
      id: '9',
      name: 'Fresh Cilantro',
      description: 'Bright, fresh cilantro leaves add herbaceous notes and visual appeal. Chopped fresh daily for maximum flavor. Sourced from local urban farms in Nairobi.',
      source: 'Nairobi Urban Farms',
      nutritionalHighlight: 'Rich in vitamins A, C, and K',
      category: 'vegetable',
    },
    {
      id: '10',
      name: 'Green Chilies',
      description: 'Fresh green chilies provide controlled heat and flavor. Carefully measured to achieve perfect spice level. Sourced from local farmers who specialize in chili cultivation.',
      source: 'Machakos County Farms, Kenya',
      nutritionalHighlight: 'Contains capsaicin and vitamin C',
      category: 'spice',
    },
    {
      id: '11',
      name: 'Gluten-Free Wrapper',
      description: 'Specially formulated gluten-free pastry made from rice flour and tapioca starch. Achieves the perfect crispy texture while remaining completely gluten-free. Certified by Kenyan food safety authorities.',
      source: 'Certified Gluten-Free Bakery, Nairobi',
      nutritionalHighlight: 'Suitable for celiac and gluten-sensitive diets',
      category: 'wrapper',
    },
    {
      id: '12',
      name: 'Sea Salt',
      description: 'Pure sea salt harvested from the Kenyan coast. Enhances all flavors naturally without additives. Used in precise amounts for perfect seasoning.',
      source: 'Mombasa Coast, Kenya',
      nutritionalHighlight: 'Contains natural trace minerals',
      category: 'spice',
    },
  ];

  const assemblySteps: AssemblyStep[] = [
    {
      id: '1',
      stepNumber: 1,
      title: 'Prepare the Filling',
      description: 'Sauté onions until translucent, then add garlic and ginger. Cook ground beef until browned, breaking it into small pieces. Add tomatoes, spices, and fresh herbs. Simmer until moisture reduces and flavors meld together.',
      icon: 'ChefHat',
    },
    {
      id: '2',
      stepNumber: 2,
      title: 'Cool the Mixture',
      description: 'Allow the filling to cool completely to room temperature. This prevents the gluten-free wrapper from becoming soggy and ensures proper sealing. Cooling also allows flavors to develop fully.',
      icon: 'Snowflake',
    },
    {
      id: '3',
      stepNumber: 3,
      title: 'Roll the Wrapper',
      description: 'Roll out gluten-free dough to 2mm thickness on a lightly floured surface. Cut into circles using a 4-inch cutter. Keep unused dough covered to prevent drying.',
      icon: 'Circle',
    },
    {
      id: '4',
      stepNumber: 4,
      title: 'Form the Cone',
      description: 'Cut each circle in half. Take one half and form a cone shape by overlapping the straight edges. Seal with water to create a secure pocket for the filling.',
      icon: 'Triangle',
    },
    {
      id: '5',
      stepNumber: 5,
      title: 'Fill and Seal',
      description: 'Fill the cone with 2 tablespoons of cooled filling. Do not overfill. Moisten the open edges with water and press firmly to seal. Ensure no gaps remain to prevent oil seepage during frying.',
      icon: 'Package',
    },
    {
      id: '6',
      stepNumber: 6,
      title: 'Deep Fry',
      description: 'Heat oil to 350°F (175°C). Fry samosas in small batches for 4-5 minutes until golden brown and crispy. Drain on paper towels. Serve hot with your favorite chutney.',
      icon: 'Flame',
    },
  ];

  const allergens: AllergenInfo[] = [
    {
      id: '1',
      name: 'Wheat (Gluten-Free Alternative)',
      severity: 'low',
      description: 'Our samosas use certified gluten-free wrappers made from rice flour and tapioca starch. Safe for celiac disease and gluten sensitivity.',
    },
    {
      id: '2',
      name: 'Potential Cross-Contamination',
      severity: 'medium',
      description: 'While we use dedicated gluten-free preparation areas, our kitchen also processes wheat products. We follow strict protocols to minimize cross-contamination risk.',
    },
    {
      id: '3',
      name: 'Spice Sensitivity',
      severity: 'low',
      description: 'Contains green chilies and black pepper. Spice level is moderate but may affect individuals with sensitivity to capsaicin or digestive sensitivities.',
    },
    {
      id: '4',
      name: 'Nightshade Vegetables',
      severity: 'low',
      description: 'Contains tomatoes and peppers (nightshade family). May affect individuals with nightshade sensitivities or autoimmune conditions.',
    },
  ];

  const certifications: CertificationBadge[] = [
    {
      id: '1',
      name: 'Kenya Bureau of Standards',
      description: 'Certified by KEBS for food safety and quality standards compliance',
      icon: 'Shield',
      verified: true,
    },
    {
      id: '2',
      name: 'Gluten-Free Certified',
      description: 'Independently verified gluten-free preparation and ingredients',
      icon: 'CheckCircle',
      verified: true,
    },
    {
      id: '3',
      name: 'Halal Certified',
      description: 'Prepared according to Islamic dietary guidelines and certified by Kenyan Islamic authorities',
      icon: 'Award',
      verified: true,
    },
    {
      id: '4',
      name: 'Local Sourcing',
      description: '95% of ingredients sourced from Kenyan farms and suppliers',
      icon: 'MapPin',
      verified: true,
    },
  ];

  const nutritionalInfo: NutritionalInfo = {
    calories: 280,
    protein: '12g',
    carbohydrates: '28g',
    fat: '14g',
    fiber: '3g',
    sodium: '420mg',
  };

  const toggleIngredient = (id: string) => {
    setExpandedIngredients((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  const expandAll = () => {
    setExpandedIngredients(new Set(ingredients.map((i) => i.id)));
  };

  const collapseAll = () => {
    setExpandedIngredients(new Set());
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-20">
        {/* Hero Section */}
        <section className="bg-card border-b border-border">
          <div className="max-w-7xl mx-auto px-5 lg:px-8 py-12">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Icon name="Info" size={24} className="text-primary" />
                </div>
                <div>
                  <h1 className="text-3xl lg:text-4xl font-bold text-foreground">
                    Ingredient Information
                  </h1>
                  <p className="text-sm font-mono text-muted-foreground uppercase tracking-wider mt-1">
                    Complete Transparency
                  </p>
                </div>
              </div>
              <p className="text-base text-muted-foreground leading-relaxed">
                We believe in complete transparency about what goes into our samosas. Every ingredient is carefully selected from trusted Nairobi suppliers, and our gluten-free preparation follows strict safety protocols.
              </p>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="max-w-7xl mx-auto px-5 lg:px-8 py-12">
          <div className="space-y-12">
            {/* Ingredients Section */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-semibold text-foreground mb-2">
                    Complete Ingredient List
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    Click any ingredient to view detailed information
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={expandAll}
                    className="px-3 py-1.5 rounded-lg text-xs font-medium text-primary hover:bg-primary/10 transition-colors duration-base"
                  >
                    Expand All
                  </button>
                  <button
                    onClick={collapseAll}
                    className="px-3 py-1.5 rounded-lg text-xs font-medium text-muted-foreground hover:bg-muted transition-colors duration-base"
                  >
                    Collapse All
                  </button>
                </div>
              </div>

              <div className="grid gap-4 lg:grid-cols-2">
                {ingredients.map((ingredient) => (
                  <IngredientCard
                    key={ingredient.id}
                    ingredient={ingredient}
                    isExpanded={expandedIngredients.has(ingredient.id)}
                    onToggle={() => toggleIngredient(ingredient.id)}
                  />
                ))}
              </div>
            </div>

            {/* Assembly Instructions */}
            <AssemblyInstructions steps={assemblySteps} />

            {/* Nutritional Information */}
            <NutritionalPanel nutrition={nutritionalInfo} />

            {/* Allergen Warnings */}
            <AllergenWarnings allergens={allergens} />

            {/* Certifications */}
            <CertificationBadges badges={certifications} />

            {/* Call to Action */}
            <div className="bg-card border border-border rounded-lg p-8">
              <div className="max-w-2xl mx-auto text-center space-y-6">
                <div className="flex justify-center">
                  <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Icon name="ShoppingCart" size={32} className="text-primary" />
                  </div>
                </div>
                <div>
                  <h2 className="text-2xl font-semibold text-foreground mb-2">
                    Ready to Order?
                  </h2>
                  <p className="text-base text-muted-foreground">
                    Now that you know what goes into our samosas, secure your order while inventory lasts.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                  <Link
                    to="/method-selection"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground text-base font-semibold transition-all duration-base shadow-warm-md hover:shadow-warm-lg"
                  >
                    <Icon name="ShoppingCart" size={20} />
                    <span>Place Order</span>
                  </Link>
                  <Link
                    to="/home-dashboard"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-muted hover:bg-muted/80 text-foreground text-base font-medium transition-all duration-base"
                  >
                    <Icon name="Home" size={20} />
                    <span>Return Home</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default IngredientInformation;