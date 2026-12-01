<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (Schema::hasTable('products') && !Schema::hasColumn('products', 'is_free_gift_only')) {
            Schema::table('products', function (Blueprint $table) {
                $table->boolean('is_free_gift_only')->default(false)->after('status')->index();
            });
        }
    }

    public function down(): void
    {
        if (Schema::hasTable('products') && Schema::hasColumn('products', 'is_free_gift_only')) {
            Schema::table('products', function (Blueprint $table) {
                $table->dropIndex(['is_free_gift_only']);
                $table->dropColumn('is_free_gift_only');
            });
        }
    }
};
