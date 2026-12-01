import { Product, Category } from '@/types';

export interface LocalizedProductFields {
  name: string;
  description: string;
  short_description?: string;
}

// Product Specific Dictionary for Kannada and Malayalam
const productDictionary: Record<string, { kn: LocalizedProductFields; ml: LocalizedProductFields }> = {
  'royal-kundan-choker-necklace-set': {
    kn: {
      name: 'ರಾಯಲ್ ಕುಂದನ್ ಚೋಕರ್ ನೆಕ್ಲೇಸ್ ಸೆಟ್',
      description: 'ರಾಜಮನೆತನದ ವಿನ್ಯಾಸದ ಕುಂದನ್ ಕಲ್ಲುಗಳಿಂದ ಕರಕುಶಲತೆಯಿಂದ ತಯಾರಿಸಿದ ನೆಕ್ಲೇಸ್ ಸೆಟ್ ಮತ್ತು ಹೊಂದಾಣಿಕೆಯ ಓಲೆಗಳು. ವಿಶೇಷ ಸಮಾರಂಭಗಳಿಗೆ ಅತ್ಯುತ್ತಮ.',
      short_description: '18K ಗೋಲ್ಡ್ ಪ್ಲೇಟೆಡ್ ಕುಂದನ್ ಚೋಕರ್ ನೆಕ್ಲೇಸ್ ಸೆಟ್',
    },
    ml: {
      name: 'റോയൽ കുന്ദൻ ചോക്കർ നെക്ലേസ് സെറ്റ്',
      description: 'രാജകീയ കുന്ദൻ കല്ലുകൾ കൊണ്ട് കൈകൊണ്ട് നിർമ്മിച്ച മനോഹരമായ ചോക്കർ മാലയും അനുയോജ്യമായ കമ്മലുകളും. ആഘോഷവേളകൾക്ക് അനുയോജ്യം.',
      short_description: '18K ഗോൾഡ് പ്ലേറ്റഡ് കുന്ദൻ ചോക്കർ നെക്ലേസ് സെറ്റ്',
    },
  },
  'handcrafted-pearl-drop-jhumkas': {
    kn: {
      name: 'ಹ್ಯಾಂಡ್‌ಕ್ರಾಫ್ಟೆಡ್ ಪರ್ಲ್ ಡ್ರಾಪ್ ಜುಮ್ಕಾ',
      description: 'ಸಾಂಪ್ರದಾಯಿಕ ಮತ್ತು ಆಧುನಿಕ ಶೈಲಿಯ ಸಮ್ಮಿಲನದ ಮುತ್ತುಗಳ ಜುಮ್ಕಾ ಓಲೆಗಳು. ಹಗುರವಾದ ತೂಕ ಮತ್ತು ದಿನನಿತ್ಯದ ಬಳಕೆಗೆ ಸೂಕ್ತ.',
      short_description: 'ಸುಂದರವಾದ ಮುತ್ತುಗಳ ಜುಮ್ಕಾ ಓಲೆಗಳು',
    },
    ml: {
      name: 'ഹാൻഡ്ക്രാഫ്റ്റഡ് പേൾ ഡ്രോപ്പ് ഝുപ്കകൾ',
      description: 'പരമ്പരാഗത ശൈലിയിലുള്ള മനോഹരമായ മുത്ത് കമ്മലുകൾ. ഭാരം കുറഞ്ഞതും ദിവസേന അണിയാൻ അനുയോജ്യമായതും.',
      short_description: 'മനോഹരമായ മുത്ത് ജുമിക്ക കമ്മലുകൾ',
    },
  },
  'floral-gold-plated-cuff-bracelet': {
    kn: {
      name: 'ಫ್ಲೋರಲ್ ಗೋಲ್ಡ್ ಪ್ಲೇಟೆಡ್ ಕಫ್ ಬ್ರೇಸ್ಲೆಟ್',
      description: 'ಹೂವಿನ ವಿನ್ಯಾಸದ 18K ಗೋಲ್ಡ್ ಪ್ಲೇಟೆಡ್ ಆಂಟಿ-ಟಾರ್ನಿಷ್ ಕಡಗ. ಯಾವುದೇ ಡ್ರೆಸ್‌ಗೆ ಅತ್ಯಾಕರ್ಷಕ ಲುಕ್ ನೀಡುತ್ತದೆ.',
      short_description: 'ಆಂಟಿ-ಟಾರ್ನಿಷ್ ಗೋಲ್ಡ್ ಪ್ಲೇಟೆಡ್ ಹೂವಿನ ಬ್ರೇಸ್ಲೆಟ್',
    },
    ml: {
      name: 'ഫ്ലോറൽ ഗോൾഡ് പ്ലേറ്റഡ് കഫ് ബ്രേസ്‌ലെറ്റ്',
      description: 'പൂക്കളുടെ ഡിസൈനിലുള്ള 18K ഗോൾഡ് പ്ലേറ്റഡ് ആന്റി-ടാർണിഷ് ബ്രേസ്‌ലെറ്റ്. ഏത് വസ്ത്രത്തോടൊപ്പം അണിയാനും അനുയോജ്യം.',
      short_description: 'ആന്റി-ടാർണിഷ് ഗോൾഡ് പ്ലേറ്റഡ് ഫ്ലോറൽ ബ്രേസ്‌ലെറ്റ്',
    },
  },
  'anti-tarnish-daily-gold-hoops': {
    kn: {
      name: 'ಆಂಟಿ-ಟಾರ್ನಿಷ್ ಡೈಲಿ ಗೋಲ್ಡ್ ಹೂಪ್ಸ್',
      description: 'ದಿನನಿತ್ಯದ ಬಳಕೆಗೆ ಸೂಕ್ತವಾದ 18K ಗೋಲ್ಡ್ ಪ್ಲೇಟೆಡ್ ವಾಟರ್‌ಪ್ರೂಫ್ ಮತ್ತು ಆಂಟಿ-ಟಾರ್ನಿಷ್ ಹೂಪ್ ಓಲೆಗಳು.',
      short_description: 'ದೈನಂದಿನ ಶೈಲಿಯ ಗೋಲ್ಡ್ ಹೂಪ್ಸ್',
    },
    ml: {
      name: 'ആന്റി-ടാർണിഷ് ഡെയ്‌ലി ഗോൾഡ് ഹൂപ്‌സ്',
      description: 'ദിവസേന ഉപയോഗിക്കാൻ അനുയോജ്യമായ 18K ഗോൾഡ് പ്ലേറ്റഡ് വാട്ടർപ്രൂഫ് ആന്റി-ടാർണിഷ് ഹൂപ്പ് കമ്മലുകൾ.',
      short_description: 'ദിനചര്യ ശൈലിയിലുള്ള ഗോൾഡ് ഹൂപ്പുകൾ',
    },
  },
  'rose-gold-stacking-ring-set': {
    kn: {
      name: 'ರೋಸ್ ಗೋಲ್ಡ್ ಸ್ಟ್ಯಾಕಿಂಗ್ ರಿಂಗ್ ಸೆಟ್',
      description: 'ಆಧುನಿಕ ರೋಸ್ ಗೋಲ್ಡ್ ಫಿನಿಶ್‌ನ 3 ಉಂಗುರಗಳ ಸೆಟ್. ಪ್ರತ್ಯೇಕವಾಗಿ ಅಥವಾ ಒಟ್ಟಿಗೆ ಧರಿಸಬಹುದು.',
      short_description: '3 ಉಂಗುರಗಳ ರೋಸ್ ಗೋಲ್ಡ್ ಸೆಟ್',
    },
    ml: {
      name: 'റോസ് ഗോൾഡ് സ്റ്റാക്കിംഗ് റിംഗ് സെറ്റ്',
      description: 'മനോഹരമായ റോസ് ഗോൾഡ് ഫിനിഷിലുള്ള 3 മോതിരങ്ങളുടെ സെറ്റ്. പ്രത്യേകം അണിയാനും ഒരുമിച്ച് ഉപയോഗിക്കാനും സാധിക്കും.',
      short_description: '3 മോതിരങ്ങളുടെ റോസ് ഗോൾഡ് സെറ്റ്',
    },
  },
};

// Category Name Translations
const categoryTranslations: Record<string, { kn: string; ml: string }> = {
  'women': { kn: 'ಮಹಿಳೆಯರ ಆಭರಣಗಳು', ml: 'വനിതകളുടെ ആഭരണങ്ങൾ' },
  'rings': { kn: 'ಉಂಗುರಗಳು', ml: 'മോതിരങ്ങൾ' },
  'earrings': { kn: 'ಓಲೆಗಳು', ml: 'കമ്മലുകൾ' },
  'necklaces': { kn: 'ನೆಕ್ಲೇಸ್‌ಗಳು', ml: 'മാലകൾ' },
  'bracelets': { kn: 'ಬಳೆಗಳು & ಕಡಗಗಳು', ml: 'വളകളും ബ്രേസ്‌ലെറ്റുകളും' },
  'diwali': { kn: 'ಹಬ್ಬದ ಸಂಗ್ರಹಣೆಗಳು', ml: 'ആഘോഷ കളക്ഷനുകൾ' },
};

// Collection Name Translations
const collectionTranslations: Record<string, { kn: string; ml: string }> = {
  'beadsbliss-favourite': { kn: 'ಇರ್ಸಾ ಅವರ ಪ್ರಿಯವಾದವುಗಳು', ml: 'ഇർസയുടെ പ്രിയപ്പെട്ടവ' },
  'diwali': { kn: 'ದೀಪಾವಳಿ ಮತ್ತು ಹಬ್ಬದ ಸಂಗ್ರಹ', ml: 'ആഘോഷ കളക്ഷനുകൾ' },
  'bestsellers': { kn: 'ಅತ್ಯುತ್ತಮ ಮಾರಾಟದ ಆಭರಣಗಳು', ml: 'ഏറ്റവും കൂടുതൽ വിറ്റഴിക്കപ്പെടുന്നവ' },
  'anti-tarnish': { kn: 'ಆಂಟಿ-ಟಾರ್ನಿಷ್ ಸಂಗ್ರಹ', ml: 'ആന്റി-ടാർണിഷ് കളക്ഷൻ' },
};

/**
 * Localize product attributes based on current active language
 */
export function getLocalizedProduct<T extends Record<string, any>>(product: T, lang: string): T {
  if (!product || lang === 'en') return product;

  const pAny = product as any;
  const slug = pAny.slug || '';
  const dictMatch = productDictionary[slug]?.[lang as 'kn' | 'ml'];

  let localizedName = pAny.name;
  let localizedDescription = pAny.description;
  let localizedShortDesc = pAny.short_description;

  if (dictMatch) {
    localizedName = dictMatch.name;
    localizedDescription = dictMatch.description;
    localizedShortDesc = dictMatch.short_description || pAny.short_description;
  } else {
    // Generic fallback localization logic for dynamic products from backend
    if (lang === 'kn' && pAny.name) {
      if (pAny.name.toLowerCase().includes('necklace')) {
        localizedName = pAny.name.replace(/necklace/gi, 'ನೆಕ್ಲೇಸ್');
      } else if (pAny.name.toLowerCase().includes('earring') || pAny.name.toLowerCase().includes('jhumka')) {
        localizedName = pAny.name.replace(/earrings?/gi, 'ಓಲೆಗಳು').replace(/jhumkas?/gi, 'ಜುಮ್ಕಾ');
      } else if (pAny.name.toLowerCase().includes('ring')) {
        localizedName = pAny.name.replace(/rings?/gi, 'ಉಂಗುರ');
      } else if (pAny.name.toLowerCase().includes('bracelet') || pAny.name.toLowerCase().includes('bangle')) {
        localizedName = pAny.name.replace(/bracelets?/gi, 'ಬ್ರೇಸ್ಲೆಟ್').replace(/bangles?/gi, 'ಬಳೆ');
      }
      localizedDescription = `ನಿಮ್ಮ ಸೌಂದರ್ಯವನ್ನು ಹೆಚ್ಚಿಸುವ ಪ್ರೀಮಿಯಂ ಆಂಟಿ-ಟಾರ್ನಿಷ್ ಮತ್ತು ವಾಟರ್‌ಪ್ರೂಫ್ ${localizedName}. ಸುಂದರ ವಿನ್ಯಾಸ ಮತ್ತು ಉತ್ತಮ ಕರಕುಶಲತೆ.`;
      localizedShortDesc = `18K ಗೋಲ್ಡ್ ಪ್ಲೇಟೆಡ್ ಆಂಟಿ-ಟಾರ್ನಿಷ್ ${localizedName}`;
    } else if (lang === 'ml' && pAny.name) {
      if (pAny.name.toLowerCase().includes('necklace')) {
        localizedName = pAny.name.replace(/necklace/gi, 'മാല');
      } else if (pAny.name.toLowerCase().includes('earring') || pAny.name.toLowerCase().includes('jhumka')) {
        localizedName = pAny.name.replace(/earrings?/gi, 'കമ്മലുകൾ').replace(/jhumkas?/gi, 'ഝുപ്കകൾ');
      } else if (pAny.name.toLowerCase().includes('ring')) {
        localizedName = pAny.name.replace(/rings?/gi, 'മോതിരം');
      } else if (pAny.name.toLowerCase().includes('bracelet') || pAny.name.toLowerCase().includes('bangle')) {
        localizedName = pAny.name.replace(/bracelets?/gi, 'ബ്രേസ്‌ലെറ്റ്').replace(/bangles?/gi, 'വളകൾ');
      }
      localizedDescription = `നിങ്ങളുടെ സൗന്ദര്യത്തിന് ചാരുത പകരുന്ന പ്രീമിയം ആന്റി-ടാർണിഷ് വാട്ടർപ്രൂഫ് ${localizedName}. മനോഹരമായ കൈவினை നിർമ്മിതി.`;
      localizedShortDesc = `18K ഗോൾഡ് പ്ലേറ്റഡ് ആന്റി-ടാർണിഷ് ${localizedName}`;
    }
  }

  return {
    ...product,
    name: localizedName,
    description: localizedDescription,
    short_description: localizedShortDesc,
  };
}

/**
 * Localize category name
 */
export function getLocalizedCategoryName(categoryName: string, categorySlug: string, lang: string): string {
  if (lang === 'en' || !categorySlug) return categoryName;
  return categoryTranslations[categorySlug]?.[lang as 'kn' | 'ml'] || categoryName;
}

/**
 * Localize collection name
 */
export function getLocalizedCollectionName(collectionName: string, collectionSlug: string, lang: string): string {
  if (lang === 'en' || !collectionSlug) return collectionName;
  return collectionTranslations[collectionSlug]?.[lang as 'kn' | 'ml'] || collectionName;
}
