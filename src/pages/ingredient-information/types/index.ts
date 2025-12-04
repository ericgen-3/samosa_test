export interface Ingredient {
  id: string;
  name: string;
  description: string;
  source: string;
  nutritionalHighlight: string;
  category: 'beef' | 'vegetable' | 'spice' | 'wrapper';
}

export interface AssemblyStep {
  id: string;
  stepNumber: number;
  title: string;
  description: string;
  icon: string;
}

export interface AllergenInfo {
  id: string;
  name: string;
  severity: 'high' | 'medium' | 'low';
  description: string;
}

export interface CertificationBadge {
  id: string;
  name: string;
  description: string;
  icon: string;
  verified: boolean;
}

export interface NutritionalInfo {
  calories: number;
  protein: string;
  carbohydrates: string;
  fat: string;
  fiber: string;
  sodium: string;
}