import type {
  GalleryItem,
  ManufacturingStage,
  Product,
  QualityStep,
  StatItem,
} from '@/types';

export const COMPANY_INFO = {
  brandName: 'Apoorva Water Tanks',
  shortBrand: 'APOORVA',
  manufacturer: 'VVK Polymers',
  tagline: 'Engineered for Water. Built to Last.',
  location: 'Thanjavur, Tamil Nadu, India',
  address:
    '93/3B, Manaiyaripatti Road, Vendayampatti Road, Budalur TK, Thanjavur – 613402, Tamil Nadu, India',
  mapUrl:
    'https://www.google.com/maps/search/?api=1&query=VVK+Polymers+Budalur+Thanjavur+613402',
  phones: ['+91 7094009999', '+91 8072646023'],
  email: 'support@apoorvawatertank.com',
  website: 'https://apoorvawatertank.com',
  certifications: ['ISO Certified', 'FDA Food-Grade Approved', 'ISI Standards'],
  aboutSummary:
    'Brand Apoorva is an elite-variant, premium quality roto-moulded water storage tank line produced using virgin Linear Low-Density Polyethylene (LLDPE), manufactured at the House of VVK Polymers in Tamil Nadu using advanced bi-axial rotational moulding.',
};

export const PRODUCTS: Product[] = [
  {
    id: 'apoorva-3-layer-classic',
    slug: 'apoorva-3-layer-classic-tank',
    name: 'Apoorva 3-Layer Classic Tank',
    tagline: 'Everyday high-strength residential & commercial storage',
    category: 'Overhead Tanks',
    capacityLabel: '500L – 5000L',
    capacities: ['500 L', '750 L', '1000 L', '1500 L', '2000 L', '3000 L', '5000 L'],
    layers: '3-Layer UV Shielded',
    material: '100% Virgin Food-Grade LLDPE',
    colors: [
      { name: 'Ocean Blue', hex: '#0284c7' },
      { name: 'Forest Green', hex: '#15803d' },
      { name: 'Onyx Black', hex: '#1e293b' },
    ],
    certifications: ['ISO Certified', 'FDA Approved', 'ISI Standard'],
    shortDescription:
      'Seamless one-piece bi-axial roto-moulded tank engineered for Indian rooftop conditions with UV-stabilized outer shell and food-grade inner lining.',
    description:
      'Manufactured from high-grade Linear Low-Density Polyethylene (LLDPE) using controlled bi-axial rotational moulding, the Apoorva 3-Layer Classic delivers uniform wall thickness without weld seams or stress points. Built to withstand intense South Indian summers while keeping stored water pure and odour-free.',
    image: '/images/tank-blue.jpg',
    gallery: ['/images/tank-blue.jpg', '/images/hero-tank.jpg', '/images/factory-rotomoulding.jpg'],
    featured: true,
    specs: [
      { label: 'Capacity Range', value: '500 – 5000 Litres' },
      { label: 'Material', value: 'Virgin LLDPE (Linear Low-Density Polyethylene)' },
      { label: 'Construction', value: '3-Layer Bi-Axial Seamless Roto-Moulded' },
      { label: 'UV Protection', value: 'UV-8 Stabilized Outer Armour' },
      { label: 'Lid System', value: 'Heavy-Duty Threaded Inspection Cover' },
      { label: 'Certifications', value: 'ISO / FDA Food-Grade / ISI' },
    ],
    applications: [
      'Independent homes and multi-storey apartments',
      'Commercial complexes, schools, and hospitals',
      'Agricultural and rural drinking water distribution',
    ],
  },
  {
    id: 'apoorva-5-layer-thermo-guard',
    slug: 'apoorva-5-layer-thermo-guard',
    name: 'Apoorva 5-Layer ThermoGuard Tank',
    tagline: 'Advanced thermal-insulated multi-layer water protection',
    category: 'Thermal & Multi-Layer',
    capacityLabel: '1000L – 5000L',
    capacities: ['1000 L', '1500 L', '2000 L', '3000 L', '5000 L'],
    layers: '5-Layer Foam-Core Insulated',
    material: 'Virgin LLDPE + Closed-Cell Foam Core',
    colors: [
      { name: 'Pearl White', hex: '#f8fafc' },
      { name: 'Cool Blue', hex: '#0ea5e9' },
      { name: 'Solar Yellow', hex: '#eab308' },
    ],
    certifications: ['ISO Certified', 'FDA Approved', 'ISI Standard'],
    shortDescription:
      'Five-layer engineered composite wall with PU-foam thermal barrier that keeps water measurably cooler in peak 45°C summer heat.',
    description:
      'Designed specifically for harsh Indian rooftop climates, the 5-Layer ThermoGuard combines an outer UV-reflective coat, dual structural LLDPE strength skins, a dark algae-blocking carbon barrier, a thermal foam-insulated core, and an antibacterial white food-grade interior.',
    image: '/images/tank-white-5layer.jpg',
    gallery: ['/images/tank-white-5layer.jpg', '/images/hero-tank.jpg', '/images/polymer-material.jpg'],
    featured: true,
    specs: [
      { label: 'Capacity Range', value: '1000 – 5000 Litres' },
      { label: 'Material', value: 'Food-Grade LLDPE + Thermal Foam Layer' },
      { label: 'Construction', value: '5-Layer Anti-Algae & Thermal Insulated' },
      { label: 'Inner Wall', value: 'Bright Food-Grade Hygienic Finish' },
      { label: 'Rib Profile', value: 'Deep Hoop Structural Reinforcement' },
      { label: 'Warranty Support', value: 'Backed by VVK Polymers QA' },
    ],
    applications: [
      'High-temperature rooftop installations across South India',
      'Premium residential villas & gated communities',
      'Hospitals, hostels, and hospitality facilities',
    ],
  },
  {
    id: 'apoorva-4-layer-pro',
    slug: 'apoorva-4-layer-pro-tank',
    name: 'Apoorva 4-Layer Pro Tank',
    tagline: 'Extra-rigid foam-enhanced wall for heavy utility loads',
    category: 'Thermal & Multi-Layer',
    capacityLabel: '750L – 3000L',
    capacities: ['750 L', '1000 L', '1500 L', '2000 L', '3000 L'],
    layers: '4-Layer Foam-Reinforced',
    material: 'Virgin LLDPE Polymer',
    colors: [
      { name: 'Ocean Blue', hex: '#0284c7' },
      { name: 'Pearl White', hex: '#f8fafc' },
      { name: 'Solar Yellow', hex: '#eab308' },
    ],
    certifications: ['ISO Certified', 'FDA Approved', 'ISI Standard'],
    shortDescription:
      'Balanced four-layer architecture with an intermediate foam cushion layer for superior impact strength and thermal stability.',
    description:
      'The 4-Layer Pro bridges standard overhead storage and extreme thermal insulation, providing added wall stiffness and resistance against cracking, bulging, or algae growth.',
    image: '/images/hero-tank.jpg',
    gallery: ['/images/hero-tank.jpg', '/images/tank-blue.jpg', '/images/factory-rotomoulding.jpg'],
    featured: true,
    specs: [
      { label: 'Capacity Range', value: '750 – 3000 Litres' },
      { label: 'Material', value: 'Virgin LLDPE' },
      { label: 'Construction', value: '4-Layer with Intermediate Foam Core' },
      { label: 'Impact Strength', value: 'High-ESCR Bi-Axial Wall Matrix' },
      { label: 'Lid Type', value: 'Air-Tight Dust & Insect Proof' },
      { label: 'Certifications', value: 'ISO / FDA / ISI' },
    ],
    applications: [
      'Urban residential apartments and duplexes',
      'Educational campuses and institutional buildings',
      'Municipal & community water points',
    ],
  },
  {
    id: 'apoorva-6-layer-extreme',
    slug: 'apoorva-6-layer-extreme',
    name: 'Apoorva 6-Layer Extreme Shield',
    tagline: 'Maximum multi-barrier flagship water storage',
    category: 'Thermal & Multi-Layer',
    capacityLabel: '1000L – 5000L',
    capacities: ['1000 L', '1500 L', '2000 L', '3000 L', '5000 L'],
    layers: '6-Layer Ultra-Insulated',
    material: 'High-Grade Virgin LLDPE + Dual Barrier',
    colors: [
      { name: 'Pearl White', hex: '#f8fafc' },
      { name: 'Royal Blue', hex: '#1d4ed8' },
    ],
    certifications: ['ISO Certified', 'FDA Approved', 'ISI Standard'],
    shortDescription:
      'Our flagship 6-layer construction delivering maximum thermal retention, zero light transmission, and decades of structural endurance.',
    description:
      'Engineered at VVK Polymers for uncompromising performance, the 6-Layer Extreme Shield layers UV-reflective armour, twin load-bearing LLDPE coats, carbon-black algae barrier, expanded thermal insulation, and an ultra-smooth antimicrobial inner surface.',
    image: '/images/tank-white-5layer.jpg',
    gallery: ['/images/tank-white-5layer.jpg', '/images/factory-rotomoulding.jpg'],
    specs: [
      { label: 'Capacity Range', value: '1000 – 5000 Litres' },
      { label: 'Material', value: 'Virgin LLDPE + Dual Thermal Core' },
      { label: 'Construction', value: '6-Layer Flagship Multi-Barrier' },
      { label: 'Light Transmission', value: '0% (Zero Algae Growth)' },
      { label: 'Operating Range', value: '-10°C to +65°C Ambient' },
      { label: 'Certifications', value: 'ISO / FDA / ISI' },
    ],
    applications: [
      'Extreme heat zones and exposed flat roofs',
      'Food-processing & potable storage reserves',
      'Luxury residences & healthcare institutions',
    ],
  },
  {
    id: 'apoorva-loft-storage-tank',
    slug: 'apoorva-loft-storage-tank',
    name: 'Apoorva Indoor Loft Tank',
    tagline: 'Compact rectangular profile for interior lofts & utility alcoves',
    category: 'Loft & Utility',
    capacityLabel: '200L – 1000L',
    capacities: ['200 L', '300 L', '500 L', '750 L', '1000 L'],
    layers: '2-Layer / 3-Layer Virgin LLDPE',
    material: '100% Food-Grade Virgin LLDPE',
    colors: [
      { name: 'Pearl White', hex: '#f8fafc' },
      { name: 'Sky Blue', hex: '#38bdf8' },
    ],
    certifications: ['ISO Certified', 'FDA Approved'],
    shortDescription:
      'Space-efficient rectangular roto-moulded tank crafted to fit seamlessly inside bathroom lofts, kitchen attics, and narrow utility spaces.',
    description:
      'Precision moulded in compact horizontal proportions without sacrificing wall strength, Apoorva Loft Tanks offer hygienic indoor water backup where rooftop placement is restricted.',
    image: '/images/tank-blue.jpg',
    gallery: ['/images/tank-blue.jpg', '/images/factory-rotomoulding.jpg'],
    specs: [
      { label: 'Capacity Range', value: '200 – 1000 Litres' },
      { label: 'Form Factor', value: 'Low-Height Rectangular Profile' },
      { label: 'Material', value: 'Food-Grade Virgin LLDPE' },
      { label: 'Surface', value: 'Smooth Easy-Wash Interior' },
      { label: 'Fittings', value: 'Reinforced Inlet / Outlet Bosses' },
      { label: 'Certifications', value: 'ISO / FDA Food-Grade' },
    ],
    applications: [
      'Apartment interior lofts and overhead slabs',
      'Modular kitchens & compact utility areas',
      'Independent bathrooms & secondary backup',
    ],
  },
  {
    id: 'apoorva-industrial-custom',
    slug: 'apoorva-industrial-custom-moulded',
    name: 'Industrial Tanks, Cold Boxes & Custom Mouldings',
    tagline: 'Heavy-duty chemical tanks, defense containers, cold storage & bins',
    category: 'Industrial & Custom',
    capacityLabel: 'Custom Specs',
    capacities: ['500 L', '1000 L', '2000 L', '5000 L', 'Custom OEM'],
    layers: 'Heavy-Wall Industrial Spec',
    material: 'LLDPE / PP / Nylon (PA6, PA66) / PVC / EVA',
    colors: [
      { name: 'Industrial Charcoal', hex: '#334155' },
      { name: 'Safety Yellow', hex: '#eab308' },
      { name: 'Ocean Blue', hex: '#0284c7' },
      { name: 'Forest Green', hex: '#15803d' },
    ],
    certifications: ['ISO Certified', 'Custom OEM QA'],
    shortDescription:
      'Bespoke roto-moulded solutions from VVK Polymers: chemical storage tanks, insulated cold boxes, defense drop containers, and heavy-duty waste bins.',
    description:
      'Beyond domestic water tanks, VVK Polymers engineers custom precision-moulded polymer products for industrial, agricultural, cold-chain, municipal, and defense applications using specialized dies and multi-polymer resins.',
    image: '/images/tank-industrial.jpg',
    gallery: ['/images/tank-industrial.jpg', '/images/factory-rotomoulding.jpg', '/images/polymer-material.png'.replace('.png', '.jpg')],
    specs: [
      { label: 'Product Portfolio', value: 'Chemical Tanks, Cold Storage Units, Defense Drop Boxes, Waste Bins' },
      { label: 'Available Polymers', value: 'LLDPE, PP, Nylon (PA6/PA66), PVC, EVA' },
      { label: 'Mould Tooling', value: 'Custom Precision Steel & Cast Aluminium Dies' },
      { label: 'Wall Thickness', value: 'Tailored to Chemical & Impact Load' },
      { label: 'Customization', value: 'Size, Shape, Colour & Branding Inserts' },
      { label: 'Manufacturing', value: 'Bi-Axial Rotomoulding at Thanjavur Plant' },
    ],
    applications: [
      'Chemical processing & industrial effluent storage',
      'Cold-chain seafood, dairy & pharma transport boxes',
      'Defense drop containers & municipal waste management',
    ],
  },
];

export const MANUFACTURING_STAGES: ManufacturingStage[] = [
  {
    step: '01',
    id: 'material',
    title: 'Virgin Polymer Material',
    subtitle: 'Food-grade LLDPE selection & batch verification',
    description:
      'Every tank begins with precisely weighed, UV-stabilized Linear Low-Density Polyethylene (LLDPE) powder — chosen for superior environmental stress-crack resistance, flowability, and food-safe purity.',
    keyMetric: '100% Virgin LLDPE Powder',
    detailPoints: [
      'Micro-pulverized LLDPE resin for uniform melt fusion',
      'FDA & food-contact compliant pigment dispersion',
      'Zero recycled filler in inner potable contact layers',
    ],
  },
  {
    step: '02',
    id: 'loading',
    title: 'Precision Mould Loading',
    subtitle: 'Measured charge into CNC-finished dies',
    description:
      'The exact shot weight of polymer powder is loaded into pre-inspected, release-coated hollow steel/aluminium moulds engineered to maintain target wall thickness across every rib and corner.',
    keyMetric: '±0.5% Shot Weight Tolerance',
    detailPoints: [
      'Precision-calibrated steel & aluminium tooling',
      'Custom multi-layer sequential powder charging',
      'Air-tight clamped parting line for seamless bodies',
    ],
  },
  {
    step: '03',
    id: 'heating',
    title: 'Controlled Oven Heating',
    subtitle: 'Uniform thermal transfer inside the chamber',
    description:
      'The closed mould enters a high-efficiency convection oven. Temperature and residence time are tightly monitored: too short leaves micro-bubbles; too long degrades polymer impact strength.',
    keyMetric: '260°C – 310°C Oven Chamber',
    detailPoints: [
      'Low-pressure forming eliminates internal moulded-in stress',
      'Balanced heat soak guarantees complete grain coalescence',
      'Multi-zone thermocouples prevent polymer scorching',
    ],
  },
  {
    step: '04',
    id: 'rotation',
    title: 'Bi-Axial Rotation',
    subtitle: 'Simultaneous 2-axis orbital tumbling',
    description:
      'Inside the oven, the mould rotates simultaneously on two perpendicular axes at calibrated speed ratios, tumbling molten polymer evenly across every internal contour and reinforcement rib.',
    keyMetric: '2-Axis Synchronized Tumbling',
    detailPoints: [
      'Primary & secondary axis ratio tuned per tank geometry',
      'Uniform wall thickness from top dome to base floor',
      'Zero weld lines, seams, or weak corner joints',
    ],
  },
  {
    step: '05',
    id: 'cooling',
    title: 'Controlled Fan Cooling',
    subtitle: 'Gradual crystallization without warping',
    description:
      'While continuing bi-axial rotation, the mould transitions to forced-air fan cooling. Controlled cooling prevents rapid shrinkage or warping, allowing the polymer to crystallize into a rigid, tough structure.',
    keyMetric: 'Controlled Thermal Crystallization',
    detailPoints: [
      'Continuous rotation during solidification prevents sagging',
      'Natural mould-release shrinkage preserves rib geometry',
      'Avoids brittle quench stress from harsh water shocks',
    ],
  },
  {
    step: '06',
    id: 'demoulding',
    title: 'Clean Demoulding',
    subtitle: 'One-piece hollow tank extraction & trimming',
    description:
      'Once cooled to safe handling temperature, the mould opens cleanly to reveal a seamless, monolithic water tank. Flash is precision-trimmed and threaded lid fittings are matched.',
    keyMetric: 'Monolithic 1-Piece Shell',
    detailPoints: [
      'Zero joint seams across tank walls or base',
      'Precision-cut manway & threaded inspection lid fit',
      'Excess polymer trim cleanly separated for sustainability',
    ],
  },
  {
    step: '07',
    id: 'quality-check',
    title: 'Final Quality Inspection',
    subtitle: 'Dimensional, wall-thickness & leak verification',
    description:
      'Every finished Apoorva tank undergoes visual, structural, ultrasonic wall-thickness, and impact checks against ISO, FDA, and ISI benchmarks before dispatch across South India.',
    keyMetric: '100% Batch Verified',
    detailPoints: [
      'Ultrasonic wall thickness check at ribs & corners',
      'Hydrostatic & leak-integrity verification',
      'Batch coding & protective dispatch staging',
    ],
  },
];

export const QUALITY_PROCESS: QualityStep[] = [
  {
    step: '01',
    title: 'Raw Material',
    description: 'Certified virgin LLDPE granules sourced for high tensile and ESCR strength.',
    standard: 'FDA Food-Grade Resin',
  },
  {
    step: '02',
    title: 'Material Check',
    description: 'Melt flow index, density, and UV-additive verification before pulverizing.',
    standard: 'Lab Batch Tested',
  },
  {
    step: '03',
    title: 'Mould Preparation',
    description: 'Die cleaning, parting-line alignment, and vent-tube calibration.',
    standard: 'Zero-Flash Tooling',
  },
  {
    step: '04',
    title: 'Roto Moulding',
    description: 'Bi-axial dual-axis oven tumbling for stress-free, seamless wall formation.',
    standard: 'Bi-Axial Precision',
  },
  {
    step: '05',
    title: 'Cooling',
    description: 'Gradual fan-assisted cooling under rotation to eliminate internal warp.',
    standard: 'Controlled Shrinkage',
  },
  {
    step: '06',
    title: 'Finishing',
    description: 'Precision edge trimming, threaded lid seating, and surface gloss inspection.',
    standard: 'Clean Trim Finish',
  },
  {
    step: '07',
    title: 'Quality Inspection',
    description: 'Wall thickness, impact resilience, and hygienic interior verification.',
    standard: 'ISO & ISI Compliant',
  },
  {
    step: '08',
    title: 'Dispatch',
    description: 'Protected stacking and logistics from our Thanjavur facility across South India.',
    standard: 'Pan-South India Supply',
  },
];

export const STATS: StatItem[] = [
  {
    id: 'years',
    value: 15,
    suffix: '+',
    label: 'Years in Manufacturing',
    sublabel: 'Rotomoulding & polymer expertise in Tamil Nadu',
  },
  {
    id: 'products',
    value: 100,
    suffix: '+',
    label: 'Product Configurations',
    sublabel: 'Tanks, cold boxes, defense containers & custom dies',
  },
  {
    id: 'customers',
    value: 1000,
    suffix: '+',
    label: 'Happy Customers',
    sublabel: 'Homes, institutions & industrial clients across South India',
  },
];

export const WHY_APOORVA = [
  {
    id: 'quality',
    title: 'Premium Quality',
    subtitle: 'Premium-grade manufacturing',
    description:
      'Crafted from 100% virgin food-grade LLDPE using bi-axial rotational moulding, delivering ISO, FDA, and ISI certified water safety.',
    badge: 'ISO / FDA / ISI',
  },
  {
    id: 'durability',
    title: 'Exceptional Durability',
    subtitle: 'Built for harsh conditions',
    description:
      'Engineered to resist UV radiation, corrosion, thermal stress, and structural cracking across decades of demanding Indian summers.',
    badge: 'UV-8 Stabilized',
  },
  {
    id: 'sustainability',
    title: 'Responsible Manufacturing',
    subtitle: 'Eco-conscious rotomoulding',
    description:
      'Low-waste rotational moulding allows minimal material scrap and long service life, supporting sustainable water conservation.',
    badge: 'Low-Waste Process',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g-1',
    title: 'Bi-Axial Rotomoulding Floor',
    category: 'Factory',
    image: '/images/factory-rotomoulding.jpg',
    caption:
      'High-precision bi-axial rotational moulding arm and convection oven inside VVK Polymers, Budalur, Thanjavur.',
    featured: true,
  },
  {
    id: 'g-2',
    title: 'Apoorva 3-Layer Overhead Series',
    category: 'Products',
    image: '/images/tank-blue.jpg',
    caption: 'Seamless ocean-blue LLDPE overhead water storage tank with ribbed hoop strength.',
  },
  {
    id: 'g-3',
    title: 'Virgin LLDPE Resin & Mould Dies',
    category: 'Process',
    image: '/images/polymer-material.jpg',
    caption: 'Micro-pulverized food-grade virgin LLDPE polymer inspected beside precision tooling.',
  },
  {
    id: 'g-4',
    title: '5-Layer ThermoGuard Series',
    category: 'Products',
    image: '/images/tank-white-5layer.jpg',
    caption: 'Thermal-insulated 5-layer tank engineered for extreme rooftop temperatures.',
    featured: true,
  },
  {
    id: 'g-5',
    title: 'Heavy Industrial & Cold-Chain Mouldings',
    category: 'Products',
    image: '/images/tank-industrial.jpg',
    caption: 'Custom chemical tanks, defense drop boxes, and insulated cold storage units.',
  },
  {
    id: 'g-6',
    title: 'QA Inspection & Dispatch Staging',
    category: 'Factory',
    image: '/images/factory-rotomoulding.jpg',
    caption: 'Finished tanks undergoing ultrasonic wall-thickness verification prior to South India dispatch.',
    featured: true,
  },
];
