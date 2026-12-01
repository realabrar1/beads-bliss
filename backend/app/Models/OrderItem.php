<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class OrderItem extends Model
{
    use HasFactory;

    public $timestamps = false;

    protected $fillable = [
        'order_id',
        'product_id',
        'variant_id',
        'product_name_snapshot',
        'sku_snapshot',
        'size_snapshot',
        'color_snapshot',
        'quantity',
        'unit_price',
        'discount_amount',
        'is_free_gift',
        'total_amount',
        'created_at',
    ];

    protected $casts = [
        'unit_price' => 'decimal:2',
        'discount_amount' => 'decimal:2',
        'total_amount' => 'decimal:2',
        'is_free_gift' => 'boolean',
    ];

    protected $appends = [
        'image_url',
    ];

    /**
     * Resolve product image URL (supports variant image, color-matched image, primary product image, and free gift image).
     */
    public function getImageUrlAttribute(): ?string
    {
        // 1. If this is a free gift item, check if FreeGiftItem has a custom display_image_url
        if ($this->is_free_gift && $this->product_id) {
            $freeGift = FreeGiftItem::where('product_id', $this->product_id)->first();
            if ($freeGift && !empty($freeGift->display_image_url)) {
                return $freeGift->display_image_url;
            }
        }

        // 2. Check if product relation is loaded with images
        $product = $this->relationLoaded('product') && $this->product
            ? $this->product
            : ($this->relationLoaded('variant') && $this->variant && $this->variant->relationLoaded('product') ? $this->variant->product : null);

        if ($product && $product->relationLoaded('images') && $product->images->isNotEmpty()) {
            // Match color if specified
            if (!empty($this->color_snapshot)) {
                $colorMatch = $product->images->first(function ($img) {
                    return !empty($img->color_name) && strcasecmp(trim($img->color_name), trim($this->color_snapshot)) === 0;
                });
                if ($colorMatch && !empty($colorMatch->image_url)) {
                    return $colorMatch->image_url;
                }
            }

            // Primary image
            $primary = $product->images->firstWhere('is_primary', true);
            if ($primary && !empty($primary->image_url)) {
                return $primary->image_url;
            }

            // First available image
            $first = $product->images->first();
            if ($first && !empty($first->image_url)) {
                return $first->image_url;
            }
        }

        // 3. Fallback queries if relations were not eager-loaded
        if ($this->variant_id) {
            $variantImg = ProductImage::where('product_variant_id', $this->variant_id)->first();
            if ($variantImg && !empty($variantImg->image_url)) {
                return $variantImg->image_url;
            }
        }

        if ($this->product_id) {
            if (!empty($this->color_snapshot)) {
                $colorImg = ProductImage::where('product_id', $this->product_id)
                    ->whereRaw('LOWER(color_name) = ?', [strtolower(trim($this->color_snapshot))])
                    ->first();
                if ($colorImg && !empty($colorImg->image_url)) {
                    return $colorImg->image_url;
                }
            }

            $primaryImg = ProductImage::where('product_id', $this->product_id)
                ->orderByDesc('is_primary')
                ->orderBy('sort_order', 'asc')
                ->first();
            if ($primaryImg && !empty($primaryImg->image_url)) {
                return $primaryImg->image_url;
            }
        }

        return null;
    }

    public function order()
    {
        return $this->belongsTo(Order::class, 'order_id');
    }

    public function product()
    {
        return $this->belongsTo(Product::class, 'product_id');
    }

    public function variant()
    {
        return $this->belongsTo(ProductVariant::class, 'variant_id');
    }
}
