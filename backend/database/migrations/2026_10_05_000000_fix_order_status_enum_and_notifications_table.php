<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // 1. Add PENDING_PAYMENT to orders.order_status ENUM
        if (Schema::hasTable('orders')) {
            DB::statement("ALTER TABLE `orders` MODIFY COLUMN `order_status` ENUM('PENDING','PENDING_PAYMENT','CONFIRMED','PROCESSING','PACKED','SHIPPED','OUT_FOR_DELIVERY','DELIVERED','CANCELLED','RETURN_REQUESTED','RETURNED','REFUNDED') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'PENDING'");
        }

        // 2. Fix notifications table: make user_id nullable and add link column
        if (Schema::hasTable('notifications')) {
            Schema::table('notifications', function (Blueprint $table) {
                if (Schema::hasColumn('notifications', 'user_id')) {
                    $table->unsignedBigInteger('user_id')->nullable()->change();
                }
                if (!Schema::hasColumn('notifications', 'link')) {
                    $table->string('link', 255)->nullable()->after('is_read');
                }
            });
        }
    }

    public function down(): void
    {
        if (Schema::hasTable('orders')) {
            DB::statement("ALTER TABLE `orders` MODIFY COLUMN `order_status` ENUM('PENDING','CONFIRMED','PROCESSING','PACKED','SHIPPED','OUT_FOR_DELIVERY','DELIVERED','CANCELLED','RETURN_REQUESTED','RETURNED','REFUNDED') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'PENDING'");
        }

        if (Schema::hasTable('notifications')) {
            Schema::table('notifications', function (Blueprint $table) {
                if (Schema::hasColumn('notifications', 'link')) {
                    $table->dropColumn('link');
                }
            });
        }
    }
};
