export interface ProductTypeDefinition {
  id: string;
  name: string;
  sizeType: string;
  sizeTypeName: string;
  defaultSizes: string[];
}

export const JEWELLERY_PRODUCT_TYPES: ProductTypeDefinition[] = [
  {
    id: 'ring',
    name: 'Ring',
    sizeType: 'ring_size',
    sizeTypeName: 'Ring Size',
    defaultSizes: ['5', '6', '7', '8', '9', '10', 'Adjustable'],
  },
  {
    id: 'bracelet',
    name: 'Bracelet',
    sizeType: 'bracelet_size',
    sizeTypeName: 'Bracelet Size',
    defaultSizes: ['6.5"', '7"', '7.5"', '8"', 'Adjustable'],
  },
  {
    id: 'necklace',
    name: 'Necklace',
    sizeType: 'necklace_length',
    sizeTypeName: 'Necklace Length',
    defaultSizes: ['16"', '18"', '20"', '22"', 'Adjustable'],
  },
  {
    id: 'chain',
    name: 'Chain',
    sizeType: 'chain_length',
    sizeTypeName: 'Chain Length',
    defaultSizes: ['16"', '18"', '20"', '22"', 'Adjustable'],
  },
  {
    id: 'anklet',
    name: 'Anklet',
    sizeType: 'anklet_size',
    sizeTypeName: 'Anklet Size',
    defaultSizes: ['8"', '9"', '10"', 'Adjustable'],
  },
  {
    id: 'choker',
    name: 'Choker',
    sizeType: 'choker_length',
    sizeTypeName: 'Choker Length',
    defaultSizes: ['14"', '16"', 'Adjustable'],
  },
  {
    id: 'earrings',
    name: 'Earrings',
    sizeType: 'one_size',
    sizeTypeName: 'Size',
    defaultSizes: ['One Size'],
  },
  {
    id: 'jhumka',
    name: 'Jhumka',
    sizeType: 'one_size',
    sizeTypeName: 'Size',
    defaultSizes: ['One Size'],
  },
  {
    id: 'studs',
    name: 'Studs',
    sizeType: 'one_size',
    sizeTypeName: 'Size',
    defaultSizes: ['One Size'],
  },
  {
    id: 'hoops',
    name: 'Hoops',
    sizeType: 'one_size',
    sizeTypeName: 'Size',
    defaultSizes: ['One Size'],
  },
  {
    id: 'ear_cuff',
    name: 'Ear Cuff',
    sizeType: 'one_size',
    sizeTypeName: 'Size',
    defaultSizes: ['One Size'],
  },
  {
    id: 'watch',
    name: 'Watch',
    sizeType: 'watch_size',
    sizeTypeName: 'Watch / Strap Size',
    defaultSizes: ['Standard', 'Small', 'Medium', 'Large', 'Adjustable'],
  },
  {
    id: 'adjustable',
    name: 'Adjustable Jewellery',
    sizeType: 'adjustable',
    sizeTypeName: 'Size',
    defaultSizes: ['Adjustable'],
  },
  {
    id: 'custom',
    name: 'Custom',
    sizeType: 'custom',
    sizeTypeName: 'Custom Size',
    defaultSizes: ['Custom'],
  },
];

export function getProductTypeConfig(typeId: string): ProductTypeDefinition {
  const found = JEWELLERY_PRODUCT_TYPES.find((pt) => pt.id === typeId.toLowerCase());
  if (found) return found;
  return {
    id: typeId,
    name: typeId.charAt(0).toUpperCase() + typeId.slice(1),
    sizeType: 'one_size',
    sizeTypeName: 'Size',
    defaultSizes: ['One Size'],
  };
}
