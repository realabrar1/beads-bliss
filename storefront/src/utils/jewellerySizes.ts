export interface JewellerySizingConfig {
  productType: string;
  sizeType: string;
  label: string; // e.g. "Select Ring Size", "Select Bracelet Size", "Chain Length", "Size"
  guideTitle: string; // e.g. "Ring Size Guide", "Bracelet Size Guide"
  validationError: string; // e.g. "Please select a ring size.", "Please select a bracelet size."
  hasSizeGuide: boolean;
}

export function getJewellerySizingConfig(productType?: string | null, productName?: string, variantSizes?: string[]): JewellerySizingConfig {
  let type = (productType || '').toLowerCase();

  // If product_type not explicitly set, derive from product name / variant sizes
  if (!type && productName) {
    const lower = productName.toLowerCase();
    if (lower.includes('ring')) type = 'ring';
    else if (lower.includes('bracelet') || lower.includes('bangle')) type = 'bracelet';
    else if (lower.includes('necklace')) type = 'necklace';
    else if (lower.includes('chain')) type = 'chain';
    else if (lower.includes('anklet')) type = 'anklet';
    else if (lower.includes('choker')) type = 'choker';
    else if (lower.includes('earring') || lower.includes('jhumka') || lower.includes('stud') || lower.includes('hoop')) type = 'earrings';
    else if (lower.includes('watch')) type = 'watch';
  }

  // If all variants are "One Size", use one_size configuration
  if (variantSizes && variantSizes.length === 1 && (variantSizes[0] === 'One Size' || variantSizes[0] === 'Free Size')) {
    type = 'earrings';
  }

  switch (type) {
    case 'ring':
      return {
        productType: 'ring',
        sizeType: 'ring_size',
        label: 'Select Ring Size',
        guideTitle: 'Ring Size Guide',
        validationError: 'Please select a ring size.',
        hasSizeGuide: true,
      };
    case 'bracelet':
      return {
        productType: 'bracelet',
        sizeType: 'bracelet_size',
        label: 'Select Bracelet Size',
        guideTitle: 'Bracelet Size Guide',
        validationError: 'Please select a bracelet size.',
        hasSizeGuide: true,
      };
    case 'necklace':
      return {
        productType: 'necklace',
        sizeType: 'necklace_length',
        label: 'Chain Length',
        guideTitle: 'Necklace Length Guide',
        validationError: 'Please select a chain length.',
        hasSizeGuide: true,
      };
    case 'chain':
      return {
        productType: 'chain',
        sizeType: 'chain_length',
        label: 'Chain Length',
        guideTitle: 'Chain Length Guide',
        validationError: 'Please select a chain length.',
        hasSizeGuide: true,
      };
    case 'anklet':
      return {
        productType: 'anklet',
        sizeType: 'anklet_size',
        label: 'Select Anklet Size',
        guideTitle: 'Anklet Size Guide',
        validationError: 'Please select an anklet size.',
        hasSizeGuide: true,
      };
    case 'choker':
      return {
        productType: 'choker',
        sizeType: 'choker_length',
        label: 'Choker Length',
        guideTitle: 'Choker Length Guide',
        validationError: 'Please select a choker length.',
        hasSizeGuide: true,
      };
    case 'watch':
      return {
        productType: 'watch',
        sizeType: 'watch_size',
        label: 'Strap Size',
        guideTitle: 'Watch Strap Guide',
        validationError: 'Please select a watch strap size.',
        hasSizeGuide: true,
      };
    case 'custom':
      return {
        productType: 'custom',
        sizeType: 'custom',
        label: 'Custom Size',
        guideTitle: 'Measurement Guide',
        validationError: 'Please select a size.',
        hasSizeGuide: false,
      };
    default:
      return {
        productType: type || 'earrings',
        sizeType: 'one_size',
        label: 'Size',
        guideTitle: 'Size Guide',
        validationError: 'Please select a size.',
        hasSizeGuide: false,
      };
  }
}
