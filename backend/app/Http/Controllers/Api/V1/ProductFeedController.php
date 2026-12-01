<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Http\Response;

class ProductFeedController extends Controller
{
    /**
     * GET /api/v1/feeds/google-merchant
     * Generates a Google Merchant Center XML (or JSON) product feed from active public products.
     */
    public function googleMerchant(Request $request)
    {
        $products = Product::with(['category', 'variants', 'images'])
            ->where('status', 'ACTIVE')
            ->where('is_free_gift_only', false)
            ->orderBy('id', 'desc')
            ->get();

        $formatImageUrl = function (?string $url) {
            if (!$url) {
                return 'https://beadsbliss.com/logo.png';
            }
            if (str_starts_with($url, 'http://') || str_starts_with($url, 'https://')) {
                return str_replace('http://', 'https://', $url);
            }
            $clean = ltrim($url, '/');
            if (!str_starts_with($clean, 'storage/')) {
                $clean = 'storage/' . $clean;
            }
            return 'https://api.beadsbliss.com/' . $clean;
        };

        if ($request->input('format') === 'json') {
            $feedItems = [];
            foreach ($products as $product) {
                $mainImage = $formatImageUrl($product->images->first()?->image_url);
                $variant = $product->variants->first();
                $sellingPrice = (float)($product->price ?: ($variant?->price ?? 0));
                $mrpPrice = (float)($product->mrp ?: ($variant?->mrp ?? $sellingPrice));

                $hasStock = $product->variants->count() > 0
                    ? $product->variants->contains(fn($v) => ($v->stock ?? 0) > 0)
                    : true;

                $colors = array_filter(array_unique($product->variants->pluck('color')->toArray()));
                $sizes = array_filter(array_unique($product->variants->pluck('size')->toArray()));
                $additionalImages = $product->images->skip(1)->pluck('image_url')->map($formatImageUrl)->take(10)->toArray();

                $feedItems[] = [
                    'id' => $product->sku ?: "ARIL-{$product->id}",
                    'title' => $product->name,
                    'description' => strip_tags($product->description ?: $product->short_description ?: "Buy {$product->name} online at BEADSBLISS."),
                    'link' => "https://beadsbliss.com/product/{$product->slug}",
                    'image_link' => $mainImage,
                    'additional_image_links' => $additionalImages,
                    'price' => number_format($mrpPrice > $sellingPrice ? $mrpPrice : $sellingPrice, 2, '.', '') . ' INR',
                    'sale_price' => $mrpPrice > $sellingPrice ? number_format($sellingPrice, 2, '.', '') . ' INR' : null,
                    'availability' => $hasStock ? 'in_stock' : 'out_of_stock',
                    'brand' => $product->brand ?: 'BEADSBLISS',
                    'condition' => 'new',
                    'identifier_exists' => 'no',
                    'gender' => 'female',
                    'age_group' => 'adult',
                    'product_type' => $product->category?->name ?: "Modern Indian Jewellery",
                    'color' => implode('/', $colors),
                    'size' => implode('/', $sizes),
                    'shipping' => [
                        'country' => 'IN',
                        'service' => 'Standard Delivery',
                        'price' => $sellingPrice >= 1499.00 ? '0.00 INR' : '50.00 INR',
                    ],
                ];
            }

            return response()->json([
                'success' => true,
                'feed_format' => 'google_merchant_json',
                'total_products' => count($feedItems),
                'items' => $feedItems,
            ]);
        }

        // XML Feed Output (RSS 2.0 with Google Merchant namespace)
        $xml = new \SimpleXMLElement('<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0"/>');
        $channel = $xml->addChild('channel');
        $channel->addChild('title', 'BEADSBLISS Product Feed');
        $channel->addChild('link', 'https://beadsbliss.com');
        $channel->addChild('description', 'Official dynamic product catalog feed for BEADSBLISS Modern Indian Jewellery.');

        foreach ($products as $product) {
            $mainImage = $formatImageUrl($product->images->first()?->image_url);
            $variant = $product->variants->first();
            $sellingPrice = (float)($product->price ?: ($variant?->price ?? 0));
            $mrpPrice = (float)($product->mrp ?: ($variant?->mrp ?? $sellingPrice));

            $hasStock = $product->variants->count() > 0
                ? $product->variants->contains(fn($v) => ($v->stock ?? 0) > 0)
                : true;

            $item = $channel->addChild('item');
            $item->addChild('g:id', htmlspecialchars($product->sku ?: "ARIL-{$product->id}"), 'http://base.google.com/ns/1.0');
            $item->addChild('g:title', htmlspecialchars($product->name), 'http://base.google.com/ns/1.0');
            
            $rawDesc = $product->description ?: $product->short_description ?: "Buy {$product->name} online at BEADSBLISS.";
            $cleanDesc = htmlspecialchars(mb_substr(trim(preg_replace('/\s+/', ' ', strip_tags($rawDesc))), 0, 5000));
            $item->addChild('g:description', $cleanDesc, 'http://base.google.com/ns/1.0');
            
            $item->addChild('g:link', htmlspecialchars("https://beadsbliss.com/product/{$product->slug}"), 'http://base.google.com/ns/1.0');
            $item->addChild('g:image_link', htmlspecialchars($mainImage), 'http://base.google.com/ns/1.0');

            // Additional image links
            foreach ($product->images->skip(1)->take(10) as $addImg) {
                if (!empty($addImg->image_url)) {
                    $item->addChild('g:additional_image_link', htmlspecialchars($formatImageUrl($addImg->image_url)), 'http://base.google.com/ns/1.0');
                }
            }

            // Price & Sale Price
            if ($mrpPrice > $sellingPrice && $sellingPrice > 0) {
                $item->addChild('g:price', number_format($mrpPrice, 2, '.', '') . ' INR', 'http://base.google.com/ns/1.0');
                $item->addChild('g:sale_price', number_format($sellingPrice, 2, '.', '') . ' INR', 'http://base.google.com/ns/1.0');
            } else {
                $item->addChild('g:price', number_format($sellingPrice, 2, '.', '') . ' INR', 'http://base.google.com/ns/1.0');
            }

            $item->addChild('g:availability', $hasStock ? 'in_stock' : 'out_of_stock', 'http://base.google.com/ns/1.0');
            $item->addChild('g:brand', htmlspecialchars($product->brand ?: 'BEADSBLISS'), 'http://base.google.com/ns/1.0');
            $item->addChild('g:condition', 'new', 'http://base.google.com/ns/1.0');
            $item->addChild('g:identifier_exists', 'no', 'http://base.google.com/ns/1.0');

            // Category classification
            $categoryName = strtolower($product->category?->name ?? '');
            $googleCategory = 'Apparel & Accessories > Jewelry';
            if (str_contains($categoryName, 'ring')) {
                $googleCategory = 'Apparel & Accessories > Jewelry > Rings';
            } elseif (str_contains($categoryName, 'earring') || str_contains($categoryName, 'stud') || str_contains($categoryName, 'jhumka')) {
                $googleCategory = 'Apparel & Accessories > Jewelry > Earrings';
            } elseif (str_contains($categoryName, 'necklace') || str_contains($categoryName, 'chain') || str_contains($categoryName, 'choker')) {
                $googleCategory = 'Apparel & Accessories > Jewelry > Necklaces';
            } elseif (str_contains($categoryName, 'bracelet') || str_contains($categoryName, 'bangle') || str_contains($categoryName, 'kada')) {
                $googleCategory = 'Apparel & Accessories > Jewelry > Bracelets';
            } elseif (str_contains($categoryName, 'watch')) {
                $googleCategory = 'Apparel & Accessories > Jewelry > Watches';
            }

            $item->addChild('g:google_product_category', htmlspecialchars($googleCategory), 'http://base.google.com/ns/1.0');
            $item->addChild('g:gender', 'female', 'http://base.google.com/ns/1.0');
            $item->addChild('g:age_group', 'adult', 'http://base.google.com/ns/1.0');
            
            if ($product->category?->name) {
                $item->addChild('g:product_type', htmlspecialchars($product->category->name), 'http://base.google.com/ns/1.0');
            }

            $colors = array_filter(array_unique($product->variants->pluck('color')->toArray()));
            if (!empty($colors)) {
                $item->addChild('g:color', htmlspecialchars(implode('/', $colors)), 'http://base.google.com/ns/1.0');
            }

            $sizes = array_filter(array_unique($product->variants->pluck('size')->toArray()));
            if (!empty($sizes)) {
                $item->addChild('g:size', htmlspecialchars(implode('/', $sizes)), 'http://base.google.com/ns/1.0');
            }

            // Shipping
            $shipping = $item->addChild('g:shipping', null, 'http://base.google.com/ns/1.0');
            $shipping->addChild('g:country', 'IN', 'http://base.google.com/ns/1.0');
            $shipping->addChild('g:service', 'Standard Delivery', 'http://base.google.com/ns/1.0');
            $shippingPrice = ($sellingPrice >= 1499.00) ? '0.00 INR' : '50.00 INR';
            $shipping->addChild('g:price', $shippingPrice, 'http://base.google.com/ns/1.0');
        }

        return response($xml->asXML(), 200, [
            'Content-Type' => 'application/xml; charset=utf-8',
        ]);
    }
}
