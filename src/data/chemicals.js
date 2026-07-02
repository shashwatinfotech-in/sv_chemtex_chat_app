export const chemicals = [
  {
    id: 'chem_001',
    name: 'Ethanol, Absolute',
    purity: '99.9%',
    grade: 'ACS Reagent Grade',
    cas: '64-17-5',
    formula: 'C₂H₅OH',
    pricePerUnit: 45.00,
    unit: 'L',
    stock: '450 L',
    hazards: ['flammable', 'irritant'],
    description: 'High-purity anhydrous alcohol suitable for general laboratory analysis, synthesis, and sanitization protocols. Specially packed in fluorinated HDPE containers.',
    molecularWeight: '46.07 g/mol'
  },
  {
    id: 'chem_002',
    name: 'Sodium Hydroxide',
    purity: '98.0%',
    grade: 'Analytical Grade Pellets',
    cas: '1310-73-2',
    formula: 'NaOH',
    pricePerUnit: 18.50,
    unit: 'kg',
    stock: '1,200 kg',
    hazards: ['corrosive', 'toxic'],
    description: 'Highly alkaline caustic soda pellets. Essential for pH regulation, saponification, and basic salt preparation. Store under dry, tightly sealed conditions.',
    molecularWeight: '39.997 g/mol'
  },
  {
    id: 'chem_003',
    name: 'Sulfuric Acid',
    purity: '95.0 - 98.0%',
    grade: 'Technical Grade',
    cas: '7664-93-9',
    formula: 'H₂SO₄',
    pricePerUnit: 65.00,
    unit: 'L',
    stock: '180 L',
    hazards: ['corrosive', 'toxic'],
    description: 'Concentrated mineral acid for chemical synthesis, industrial applications, and metallurgy. Handle with extreme caution using full personal protective equipment.',
    molecularWeight: '98.079 g/mol'
  },
  {
    id: 'chem_004',
    name: 'Acetone',
    purity: '99.5%',
    grade: 'HPLC Grade',
    cas: '67-64-1',
    formula: '(CH₃)₂CO',
    pricePerUnit: 38.00,
    unit: 'L',
    stock: '850 L',
    hazards: ['flammable', 'irritant'],
    description: 'Highly volatile, polar organic solvent. Optimal for glassware cleaning, organic extractions, and chromatography preparations. Keep away from heat sources.',
    molecularWeight: '58.08 g/mol'
  },
  {
    id: 'chem_005',
    name: 'Hydrochloric Acid',
    purity: '37%',
    grade: 'Reagent Grade',
    cas: '7647-01-0',
    formula: 'HCl',
    pricePerUnit: 29.50,
    unit: 'L',
    stock: '310 L',
    hazards: ['corrosive', 'irritant'],
    description: 'Strong aqueous acid commonly utilized for adjusting pH levels, acid-base titrations, and chemical synthesis. Yields dense acid vapors; use in a fume hood.',
    molecularWeight: '36.46 g/mol'
  },
  {
    id: 'chem_006',
    name: 'Isopropanol',
    purity: '99.8%',
    grade: 'Electronic Grade',
    cas: '67-63-0',
    formula: 'C₃H₇OH',
    pricePerUnit: 32.00,
    unit: 'L',
    stock: '600 L',
    hazards: ['flammable', 'irritant'],
    description: 'Premium electronics-grade isopropyl alcohol (IPA) used for semiconductor cleaning, precision optical polishing, and industrial drying agent workflows.',
    molecularWeight: '60.1 g/mol'
  }
];

export const getChemicalById = (id) => chemicals.find(c => c.id === id);
