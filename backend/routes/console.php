<?php

use Illuminate\Foundation\Inspiring;
use Illuminate\Support\Facades\Artisan;
use App\Jobs\SendEmailNotificationJob;

Artisan::command('inspire', function () {
    $this->comment(Inspiring::quote());
})->purpose('Display an inspiring quote');

/**
 * Test Order Emails (Customer Confirmation, Admin Alert, Order Tracking)
 */
Artisan::command('email:test-order {--email= : Recipient email address} {--type=all : Type of email to test: customer, admin, tracking, or all}', function () {
    $recipient = $this->option('email') ?: env('ADMIN_NOTIFICATION_EMAIL', 'info.beadsbliss@gmail.com');
    $type = strtolower($this->option('type') ?: 'all');

    $this->info("------------------------------------------------------------------");
    $this->info(" BEADSBLISS - Order Email Notification Diagnostic Tester");
    $this->info(" Target Recipient: {$recipient}");
    $this->info(" Testing Type: {$type}");
    $this->info("------------------------------------------------------------------");

    $dummyOrder = [
        'id' => 999,
        'order_number' => 'BEADSBLISS-TEST-' . rand(1000, 9999),
        'order_status' => 'PROCESSING',
        'payment_method' => 'COD',
        'payment_status' => 'PENDING',
        'subtotal' => 2499.00,
        'discount_amount' => 200.00,
        'shipping_amount' => 0.00,
        'total_amount' => 2299.00,
        'total' => 2299.00,
        'carrier' => 'Delhivery Express',
        'courier_name' => 'Delhivery Express',
        'tracking_number' => 'DL9876543210IN',
        'tracking_url' => 'https://www.delhivery.com/track/package/DL9876543210IN',
        'estimated_delivery' => '2 - 3 Business Days',
        'shipping_address' => [
            'name' => 'Valued Test Customer',
            'address' => 'Flat 4B, Emerald Royale Heights',
            'city' => 'Mumbai',
            'state' => 'Maharashtra',
            'pincode' => '400001',
            'phone' => '+91 98765 43210',
            'email' => $recipient,
        ],
        'shipping_address_snapshot' => [
            'name' => 'Valued Test Customer',
            'address' => 'Flat 4B, Emerald Royale Heights',
            'city' => 'Mumbai',
            'state' => 'Maharashtra',
            'pincode' => '400001',
            'phone' => '+91 98765 43210',
            'email' => $recipient,
        ],
        'items' => [
            [
                'product_name_snapshot' => 'Royale Diamond Cut Solitaire Ring',
                'color_snapshot' => 'Rose Gold',
                'size_snapshot' => '16mm',
                'quantity' => 1,
                'unit_price' => 2499.00,
                'total_amount' => 2499.00,
            ],
        ],
    ];

    try {
        if ($type === 'customer' || $type === 'all') {
            $this->comment("1. Sending Customer Order Confirmation (Congrats / Receipt)...");
            SendEmailNotificationJob::dispatchSync(
                'order_confirmation',
                $recipient,
                'Valued Test Customer',
                ['order' => $dummyOrder, 'customer_name' => 'Valued Test Customer']
            );
            $this->info("   [SUCCESS] Customer Order Confirmation dispatched.");
        }

        if ($type === 'admin' || $type === 'all') {
            $this->comment("2. Sending Admin New Order Notification Alert...");
            SendEmailNotificationJob::dispatchSync(
                'admin_new_order',
                $recipient,
                'Admin Concierge',
                ['order' => $dummyOrder]
            );
            $this->info("   [SUCCESS] Admin New Order Alert dispatched.");
        }

        if ($type === 'tracking' || $type === 'all') {
            $this->comment("3. Sending Order Tracking & Shipment Dispatched Email...");
            $dummyOrder['order_status'] = 'SHIPPED';
            SendEmailNotificationJob::dispatchSync(
                'order_shipped',
                $recipient,
                'Valued Test Customer',
                ['order' => $dummyOrder]
            );
            $this->info("   [SUCCESS] Order Tracking (Shipped) dispatched.");
        }

        $this->newLine();
        $this->info("All requested test emails have been processed! Check the inbox and spam folder for {$recipient}.");
    } catch (\Throwable $e) {
        $this->error("Failed to send test email: " . $e->getMessage());
    }
})->purpose('Send test order confirmation, admin order alert, and order tracking emails');
