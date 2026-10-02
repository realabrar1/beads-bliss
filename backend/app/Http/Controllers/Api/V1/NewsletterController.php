<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\StoreNotification;
use App\Jobs\SendEmailNotificationJob;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Schema;

class NewsletterController extends Controller
{
    /**
     * Subscribe customer email to ARILHA newsletter
     * POST /api/v1/newsletter/subscribe
     */
    public function subscribe(Request $request): JsonResponse
    {
        $request->validate([
            'email' => 'required|email|max:255',
        ]);

        $email = strtolower(trim($request->input('email')));

        // 1. Ensure newsletter_subscribers table exists
        if (!Schema::hasTable('newsletter_subscribers')) {
            Schema::create('newsletter_subscribers', function ($table) {
                $table->id();
                $table->string('email', 191)->unique();
                $table->boolean('is_active')->default(true);
                $table->string('coupon_code', 50)->default('ARILHA10');
                $table->timestamps();
            });
        }

        // 2. Insert or ignore if already subscribed
        $existing = DB::table('newsletter_subscribers')->where('email', $email)->first();
        $isNew = false;

        if (!$existing) {
            DB::table('newsletter_subscribers')->insert([
                'email' => $email,
                'is_active' => true,
                'coupon_code' => 'ARILHA10',
                'created_at' => now(),
                'updated_at' => now(),
            ]);
            $isNew = true;
        }

        // 3. Dispatch Admin Alert & Store Notification for new subscribers
        if ($isNew) {
            try {
                // Admin Email Alert to arilha017@gmail.com
                $adminEmail = env('ADMIN_NOTIFICATION_EMAIL', 'arilha017@gmail.com');
                SendEmailNotificationJob::dispatch(
                    'welcome_email',
                    $adminEmail,
                    'Admin Concierge',
                    [
                        'customer_name' => 'Newsletter Subscriber',
                        'email' => $email,
                    ],
                    "[ALERT] New Newsletter Subscriber: {$email}"
                );

                // Live Store Notification in Admin Dashboard Header
                StoreNotification::createNotification(
                    'New Subscriber Joined',
                    "Email {$email} subscribed to the ARILHA Club.",
                    'user',
                    '/dashboard/customers'
                );

                // Welcome Email to Subscriber
                SendEmailNotificationJob::dispatch(
                    'welcome_email',
                    $email,
                    'ARILHA Club Member',
                    [
                        'customer_name' => 'ARILHA Club Member',
                        'coupon_code' => 'ARILHA10',
                    ]
                );
            } catch (\Throwable $ex) {
                Log::warning('NewsletterController: Failed to dispatch notifications: ' . $ex->getMessage());
            }
        }

        return response()->json([
            'success' => true,
            'message' => 'Thank you for joining the ARILHA Club! Use promo code ARILHA10 for 10% off your order.',
            'data' => [
                'coupon_code' => 'ARILHA10',
                'discount' => '10% OFF',
                'is_new' => $isNew,
            ],
        ], 200);
    }
}
