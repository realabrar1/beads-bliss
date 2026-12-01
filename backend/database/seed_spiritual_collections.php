<?php

require_once __DIR__ . '/../vendor/autoload.php';
$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Models\Collection;
use App\Models\Product;

$spiritualCollections = [
    [
        'name' => 'Wealth & Prosperity',
        'slug' => 'wealth-prosperity',
        'description' => 'Handcrafted jade, aventurine, emerald, and golden gemstone talismans designed to invite divine wealth, continuous abundance, and auspicious prosperity.',
        'image_url' => '/images/collections/wealth_prosperity.jpg',
        'banner_url' => '/images/collections/wealth_prosperity.jpg',
        'seo_title' => 'Wealth & Prosperity Gemstones | Abundance & Fortune Jewellery | BeadsBliss',
        'seo_description' => 'Discover sacred jade, emerald, and green aventurine jewellery for wealth, abundance, and business prosperity at BeadsBliss.',
        'status' => 'ACTIVE',
        'sort_order' => 1,
        'keywords' => ['green', 'jade', 'emerald', 'necklace', 'temple', 'gold', 'choker']
    ],
    [
        'name' => 'Love & Peace',
        'slug' => 'love-peace',
        'description' => 'Sacred rose quartz, luminous pearls, and tender gemstone jewels crafted to open the heart chakra, encourage gentle self-love, and nurture harmonious relationships.',
        'image_url' => '/images/collections/love_peace.jpg',
        'banner_url' => '/images/collections/love_peace.jpg',
        'seo_title' => 'Love & Peace Rose Quartz Jewels | Heart Chakra Harmony | BeadsBliss',
        'seo_description' => 'Embrace unconditional love and serenity with pure rose quartz, freshwater pearls, and heart-healing crystal jewellery from BeadsBliss.',
        'status' => 'ACTIVE',
        'sort_order' => 2,
        'keywords' => ['pearl', 'pink', 'rose', 'love', 'earrings', 'drop', 'layered']
    ],
    [
        'name' => 'Success & Protection',
        'slug' => 'success-protection',
        'description' => 'Auspicious antique golden Ganesha emblems, tiger eye, and divine shielding gemstones consecrated to remove life obstacles and guide you toward triumph.',
        'image_url' => '/images/collections/success_protection.jpg',
        'banner_url' => '/images/collections/success_protection.jpg',
        'seo_title' => 'Success & Protection Talismans | Divine Guidance & Shielding | BeadsBliss',
        'seo_description' => 'Conquer challenges and shield your energy with consecrated Ganesha emblems, tiger eye, and gold-plated protection necklaces.',
        'status' => 'ACTIVE',
        'sort_order' => 3,
        'keywords' => ['haram', 'temple', 'traditional', 'kundan', 'gold', 'protective', 'ganesha']
    ],
    [
        'name' => 'Stress Relieving',
        'slug' => 'stress-relieving',
        'description' => 'High-vibration amethyst clusters, aquamarine, and soothing crystal jewellery to release anxious tension, restore inner serenity, and balance the spirit.',
        'image_url' => '/images/collections/stress_relieving.jpg',
        'banner_url' => '/images/collections/stress_relieving.jpg',
        'seo_title' => 'Stress Relieving Amethyst & Crystal Jewels | Calm & Anxiety Relief | BeadsBliss',
        'seo_description' => 'Soothe your mind and wash away everyday stress with authentic amethyst, aquamarine, and calming chakra crystal creations.',
        'status' => 'ACTIVE',
        'sort_order' => 4,
        'keywords' => ['amethyst', 'stone', 'blue', 'sapphire', 'calm', 'necklace', 'choker']
    ],
];

$allProducts = Product::where('status', 'ACTIVE')->get();
echo "Found " . $allProducts->count() . " active products.\n";

foreach ($spiritualCollections as $colData) {
    $keywords = $colData['keywords'];
    unset($colData['keywords']);

    $col = Collection::updateOrCreate(
        ['slug' => $colData['slug']],
        $colData
    );
    echo "Saved Collection: {$col->name} (ID: {$col->id}, Slug: {$col->slug})\n";

    // Find matching products by keywords in name or description
    $matchedProductIds = [];
    foreach ($allProducts as $prod) {
        $text = strtolower($prod->name . ' ' . $prod->description . ' ' . $prod->short_description);
        foreach ($keywords as $kw) {
            if (strpos($text, strtolower($kw)) !== false) {
                $matchedProductIds[] = $prod->id;
                break;
            }
        }
    }

    // If fewer than 4 matched, take some active products as fallback
    if (count($matchedProductIds) < 4) {
        $fallback = $allProducts->pluck('id')->take(6)->toArray();
        $matchedProductIds = array_unique(array_merge($matchedProductIds, $fallback));
    }

    $col->products()->sync($matchedProductIds);
    echo "  -> Attached " . count($matchedProductIds) . " products to {$col->name}.\n";
}

echo "All 4 Spiritual Collections seeded successfully!\n";
