<?php

namespace App\Http\Controllers\Api\V1\Admin;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\FreeGiftCampaign;
use App\Models\FreeGiftItem;
use App\Models\Inventory;
use App\Models\Product;
use App\Models\ProductImage;
use App\Models\ProductVariant;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Str;

class FreeGiftAdminController extends Controller
{
    /**
     * Get Free Gift Campaign Settings & Analytics Summary
     */
    public function getCampaign(): JsonResponse
    {
        $campaign = FreeGiftCampaign::firstOrCreate(
            ['status' => 'ACTIVE'],
            [
                'name' => 'Free Gift Offer',
                'description' => 'Get a free gift on orders ₹899 or above',
                'min_order_amount' => 899.00,
                'online_payment_eligible' => true,
                'cod_eligible_above_threshold' => true,
                'max_gifts_per_order' => 1,
                'status' => 'ACTIVE',
            ]
        );

        $totalClaimed = FreeGiftItem::sum('claimed_count');
        $totalStock = FreeGiftItem::sum('gift_stock');

        return response()->json([
            'success' => true,
            'data' => [
                'campaign' => $campaign,
                'analytics' => [
                    'total_gifts_claimed' => (int) $totalClaimed,
                    'remaining_stock' => (int) $totalStock,
                    'total_configured_gifts' => FreeGiftItem::count(),
                ],
            ],
        ], 200);
    }

    /**
     * Update Free Gift Campaign Rules & Status
     */
    public function updateCampaign(Request $request): JsonResponse
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'min_order_amount' => 'required|numeric|min:0',
            'online_payment_eligible' => 'boolean',
            'cod_eligible_above_threshold' => 'boolean',
            'status' => 'required|in:ACTIVE,INACTIVE',
            'start_at' => 'nullable|date',
            'end_at' => 'nullable|date',
        ]);

        $campaign = FreeGiftCampaign::first();
        if (!$campaign) {
            $campaign = new FreeGiftCampaign();
        }

        $campaign->fill([
            'name' => $request->input('name'),
            'description' => $request->input('description'),
            'min_order_amount' => (float) $request->input('min_order_amount', 500.00),
            'online_payment_eligible' => $request->boolean('online_payment_eligible', true),
            'cod_eligible_above_threshold' => $request->boolean('cod_eligible_above_threshold', true),
            'start_at' => $request->input('start_at'),
            'end_at' => $request->input('end_at'),
            'status' => $request->input('status', 'ACTIVE'),
        ]);

        $campaign->save();

        return response()->json([
            'success' => true,
            'message' => 'Free Gift campaign rules updated successfully.',
            'data' => $campaign,
        ], 200);
    }

    /**
     * List all Configured Free Gift Products
     */
    public function indexItems(): JsonResponse
    {
        $items = FreeGiftItem::with(['product.images', 'product.variants', 'variant'])
            ->orderBy('id', 'desc')
            ->get();

        return response()->json([
            'success' => true,
            'data' => $items,
        ], 200);
    }

    /**
     * Add a product as a Free Gift (either creating a new gift product or linking an existing one)
     */
    public function storeItem(Request $request): JsonResponse
    {
        $isNewProduct = $request->boolean('create_new_product') || !$request->filled('product_id') || $request->input('product_id') === 'new';

        if ($isNewProduct) {
            $request->validate([
                'gift_title' => 'required|string|max:255',
                'gift_stock' => 'required|integer|min:0',
                'description' => 'nullable|string',
                'display_image_url' => 'nullable|string|max:500',
                'reference_price' => 'nullable|numeric|min:0',
            ]);

            DB::beginTransaction();
            try {
                // Find or auto-create a category
                $category = Category::first();
                if (!$category) {
                    $category = Category::create([
                        'name' => 'Free Gifts & Rewards',
                        'slug' => 'free-gifts-rewards',
                        'description' => 'Promotional items and free gifts',
                        'status' => 'ACTIVE',
                        'sort_order' => 999,
                    ]);
                }

                $sku = 'GIFT-' . strtoupper(Str::random(6));
                $slug = Str::slug($request->input('gift_title')) . '-gift-' . strtolower(Str::random(4));

                $productData = [
                    'category_id' => $category->id,
                    'name' => $request->input('gift_title'),
                    'slug' => $slug,
                    'sku' => $sku,
                    'brand' => 'BEADSBLISS',
                    'gender' => 'WOMEN',
                    'status' => 'ACTIVE',
                    'description' => $request->input('description') ?: 'Exclusive complimentary free gift from BEADSBLISS.',
                    'short_description' => 'Promotional Free Gift',
                ];

                // Check if column exists in the database table (safe for both migrated and un-migrated DBs)
                if (Schema::hasColumn('products', 'is_free_gift_only')) {
                    $productData['is_free_gift_only'] = true;
                }

                $product = Product::create($productData);

                $refPrice = (float) $request->input('reference_price', 299.00);
                $stock = (int) $request->input('gift_stock', 50);

                $variant = ProductVariant::create([
                    'product_id' => $product->id,
                    'sku' => $sku . '-V1',
                    'size' => 'Free Size',
                    'color' => 'Standard',
                    'price' => 0.00,
                    'mrp' => $refPrice,
                    'stock' => $stock,
                    'low_stock_threshold' => 5,
                    'status' => 'ACTIVE',
                ]);

                Inventory::create([
                    'variant_id' => $variant->id,
                    'available_quantity' => $stock,
                    'reserved_quantity' => 0,
                    'low_stock_threshold' => 5,
                ]);

                $imgUrl = $request->input('display_image_url');
                if ($imgUrl) {
                    ProductImage::create([
                        'product_id' => $product->id,
                        'product_variant_id' => $variant->id,
                        'image_url' => $imgUrl,
                        'is_primary' => true,
                        'sort_order' => 0,
                    ]);
                }

                $campaign = FreeGiftCampaign::where('status', 'ACTIVE')->first();

                $item = FreeGiftItem::create([
                    'campaign_id' => $campaign ? $campaign->id : null,
                    'product_id' => $product->id,
                    'variant_id' => $variant->id,
                    'gift_title' => $request->input('gift_title'),
                    'description' => $request->input('description'),
                    'display_image_url' => $imgUrl,
                    'gift_stock' => $stock,
                    'claimed_count' => 0,
                    'status' => 'ACTIVE',
                ]);

                DB::commit();

                return response()->json([
                    'success' => true,
                    'message' => 'Free gift product created successfully and marked as Exclusive Free Gift.',
                    'data' => $item->load(['product.images', 'variant']),
                ], 201);
            } catch (\Throwable $e) {
                DB::rollBack();
                Log::error('Failed to create free gift product: ' . $e->getMessage(), ['trace' => $e->getTraceAsString()]);
                return response()->json([
                    'success' => false,
                    'message' => 'Failed to create free gift product: ' . $e->getMessage(),
                ], 500);
            }
        }

        // Linking existing catalog product
        $request->validate([
            'product_id' => 'required|exists:products,id',
            'gift_stock' => 'required|integer|min:0',
            'gift_title' => 'nullable|string|max:255',
            'display_image_url' => 'nullable|string|max:500',
            'is_free_gift_only' => 'nullable|boolean',
        ]);

        $productId = (int) $request->input('product_id');
        $product = Product::with('images')->find($productId);

        if ($request->has('is_free_gift_only') && $product && Schema::hasColumn('products', 'is_free_gift_only')) {
            $product->update([
                'is_free_gift_only' => $request->boolean('is_free_gift_only'),
            ]);
        }

        $existing = FreeGiftItem::where('product_id', $productId)->first();
        if ($existing) {
            $existing->update([
                'gift_stock' => (int) $request->input('gift_stock'),
                'gift_title' => $request->input('gift_title', $existing->gift_title),
                'display_image_url' => $request->input('display_image_url', $existing->display_image_url),
                'status' => 'ACTIVE',
            ]);

            return response()->json([
                'success' => true,
                'message' => 'Free gift item updated successfully.',
                'data' => $existing->load(['product.images', 'variant']),
            ], 200);
        }

        $campaign = FreeGiftCampaign::where('status', 'ACTIVE')->first();

        $imgUrl = $request->input('display_image_url');
        if (!$imgUrl && $product) {
            $primaryImg = $product->images ? $product->images->firstWhere('is_primary', true) : null;
            $firstImg = $product->images ? $product->images->first() : null;
            $imgUrl = $primaryImg ? $primaryImg->image_url : ($firstImg ? $firstImg->image_url : null);
        }

        $item = FreeGiftItem::create([
            'campaign_id' => $campaign ? $campaign->id : null,
            'product_id' => $productId,
            'gift_title' => $request->input('gift_title') ?: ($product ? $product->name : 'Free Gift'),
            'display_image_url' => $imgUrl,
            'gift_stock' => (int) $request->input('gift_stock', 50),
            'claimed_count' => 0,
            'status' => 'ACTIVE',
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Product marked as Free Gift successfully.',
            'data' => $item->load(['product.images', 'variant']),
        ], 201);
    }

    /**
     * Update Free Gift Item (stock, title, image, status, and is_free_gift_only exclusivity)
     */
    public function updateItem(Request $request, $id): JsonResponse
    {
        $item = FreeGiftItem::with('product')->find($id);

        if (!$item) {
            return response()->json(['success' => false, 'message' => 'Free gift item not found.'], 404);
        }

        $item->update([
            'gift_title' => $request->input('gift_title', $item->gift_title),
            'gift_stock' => $request->has('gift_stock') ? (int)$request->input('gift_stock') : $item->gift_stock,
            'display_image_url' => $request->input('display_image_url', $item->display_image_url),
            'status' => $request->input('status', $item->status),
        ]);

        if ($request->has('is_free_gift_only') && $item->product && Schema::hasColumn('products', 'is_free_gift_only')) {
            $item->product->update([
                'is_free_gift_only' => $request->boolean('is_free_gift_only'),
            ]);
        }

        return response()->json([
            'success' => true,
            'message' => 'Free gift item updated.',
            'data' => $item->load(['product.images', 'variant']),
        ], 200);
    }

    /**
     * Toggle Store Visibility Exclusivity (Hidden from Store vs Public in Store)
     */
    public function toggleExclusivity($id): JsonResponse
    {
        $item = FreeGiftItem::with('product')->find($id);

        if (!$item || !$item->product) {
            return response()->json(['success' => false, 'message' => 'Free gift product not found.'], 404);
        }

        if (!Schema::hasColumn('products', 'is_free_gift_only')) {
            return response()->json([
                'success' => false,
                'message' => 'The database column "is_free_gift_only" does not exist yet. Please run the SQL migration or ALTER TABLE query in phpMyAdmin.',
            ], 400);
        }

        $newVal = !$item->product->is_free_gift_only;
        $item->product->update(['is_free_gift_only' => $newVal]);

        return response()->json([
            'success' => true,
            'message' => $newVal
                ? 'Product is now an Exclusive Free Gift (hidden from regular website arrivals, shop & search).'
                : 'Product is now visible in both general website catalog and Free Gift selection.',
            'data' => $item->load(['product.images', 'variant']),
        ], 200);
    }

    /**
     * Remove product from Free Gifts
     */
    public function destroyItem($id): JsonResponse
    {
        $item = FreeGiftItem::with('product')->find($id);
        if ($item) {
            if ($item->product && $item->product->is_free_gift_only) {
                // If it was created solely as a free gift, deactivate product
                $item->product->update(['status' => 'INACTIVE']);
            }
            $item->delete();
        }

        return response()->json([
            'success' => true,
            'message' => 'Free gift item removed.',
        ], 200);
    }
}
