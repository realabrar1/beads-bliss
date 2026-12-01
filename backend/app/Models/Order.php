<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Order extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'order_number',
        'subtotal',
        'discount_amount',
        'shipping_amount',
        'tax_amount',
        'total_amount',
        'currency',
        'payment_status',
        'order_status',
        'shipping_address_snapshot',
        'billing_address_snapshot',
        'carrier',
        'tracking_number',
        'tracking_url',
        'shipped_at',
        'delivered_at',
    ];

    protected $casts = [
        'shipping_address_snapshot' => 'array',
        'billing_address_snapshot' => 'array',
        'subtotal' => 'float',
        'discount_amount' => 'float',
        'shipping_amount' => 'float',
        'tax_amount' => 'float',
        'total_amount' => 'float',
        'shipped_at' => 'datetime',
        'delivered_at' => 'datetime',
    ];

    protected $appends = [
        'customer_id',
        'status',
        'shipping_address',
        'total',
        'courier_name',
        'free_gift_eligibility',
    ];

    public function getShippingAddressAttribute()
    {
        return $this->shipping_address_snapshot ?? [];
    }

    public function getTotalAttribute()
    {
        return $this->total_amount;
    }

    public function getCourierNameAttribute()
    {
        return $this->carrier;
    }

    /**
     * Compute free gift promotion eligibility, claimed gift details & available gift options.
     */
    public function getFreeGiftEligibilityAttribute(): array
    {
        try {
            $freeGiftService = app(\App\Services\FreeGiftService::class);
            $campaign = $freeGiftService->getActiveCampaign();
            $threshold = $campaign ? (float)$campaign->min_order_amount : 899.00;
            $subtotal = (float)($this->subtotal ?? 0);
            $isEligible = ($subtotal >= $threshold);

            $claimedItem = $this->relationLoaded('items')
                ? $this->items->firstWhere('is_free_gift', true)
                : $this->items()->where('is_free_gift', true)->first();

            $claimedGiftData = null;
            if ($claimedItem) {
                $claimedGiftData = [
                    'id' => $claimedItem->id,
                    'product_id' => $claimedItem->product_id,
                    'variant_id' => $claimedItem->variant_id,
                    'product_name' => $claimedItem->product_name_snapshot,
                    'sku' => $claimedItem->sku_snapshot,
                    'color' => $claimedItem->color_snapshot,
                    'size' => $claimedItem->size_snapshot,
                    'image_url' => $claimedItem->image_url,
                    'quantity' => $claimedItem->quantity,
                    'unit_price' => 0.00,
                    'total_amount' => 0.00,
                    'is_free_gift' => true,
                ];
            }

            return [
                'campaign_name' => $campaign?->name ?? 'Free Gift Offer',
                'description' => $campaign?->description ?? 'Get a free gift on orders ₹' . number_format($threshold, 0) . ' or above',
                'threshold' => $threshold,
                'subtotal' => $subtotal,
                'is_eligible' => $isEligible,
                'has_free_gift_claimed' => !is_null($claimedItem),
                'claimed_gift' => $claimedGiftData,
                'eligible_gifts' => ($isEligible && !$claimedItem) ? $freeGiftService->getEligibleGiftOptions() : [],
            ];
        } catch (\Throwable $e) {
            return [
                'campaign_name' => 'Free Gift Offer',
                'description' => 'Get a free gift on orders ₹899 or above',
                'threshold' => 899.00,
                'subtotal' => (float)($this->subtotal ?? 0),
                'is_eligible' => ((float)($this->subtotal ?? 0) >= 899.00),
                'has_free_gift_claimed' => false,
                'claimed_gift' => null,
                'eligible_gifts' => [],
            ];
        }
    }

    public function user()
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    public function customer()
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    public function getCustomerIdAttribute()
    {
        return $this->attributes['user_id'] ?? null;
    }

    public function getStatusAttribute()
    {
        return $this->attributes['order_status'] ?? 'PENDING';
    }

    public function setStatusAttribute($value)
    {
        $this->attributes['order_status'] = $value;
    }

    public function items()
    {
        return $this->hasMany(OrderItem::class, 'order_id');
    }

    public function payments()
    {
        return $this->hasMany(Payment::class, 'order_id');
    }

    public function latestPayment()
    {
        return $this->hasOne(Payment::class, 'order_id')->latestOfMany();
    }

    public function statusHistory()
    {
        return $this->hasMany(OrderStatusHistory::class, 'order_id')->orderBy('id', 'desc');
    }
}
