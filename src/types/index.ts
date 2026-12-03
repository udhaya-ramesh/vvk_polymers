export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  category: 'Overhead Tanks' | 'Thermal & Multi-Layer' | 'Loft & Utility' | 'Industrial & Custom';
  capacityLabel: string;
  capacities: string[];
  layers: string;
  material: string;
  colors: { name: string; hex: string }[];
  certifications: string[];
  shortDescription: string;
  description: string;
  image: string;
  gallery: string[];
  featured?: boolean;
  specs: ProductSpec[];
  applications: string[];
}

export interface ManufacturingStage {
  step: string;
  id: string;
  title: string;
  subtitle: string;
  description: string;
  keyMetric: string;
  detailPoints: string[];
}

export interface QualityStep {
  step: string;
  title: string;
  description: string;
  standard: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Factory' | 'Products' | 'Process';
  image: string;
  caption: string;
  featured?: boolean;
}

export interface StatItem {
  id: string;
  value: number;
  suffix: string;
  label: string;
  sublabel: string;
}

export interface EnquiryFormData {
  name: string;
  phone: string;
  email: string;
  requirement: string;
  message: string;
}
