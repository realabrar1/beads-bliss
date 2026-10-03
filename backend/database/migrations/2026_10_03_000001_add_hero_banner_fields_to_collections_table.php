<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (Schema::hasTable('collections')) {
            Schema::table('collections', function (Blueprint $table) {
                if (!Schema::hasColumn('collections', 'show_in_hero')) {
                    $table->boolean('show_in_hero')->default(false)->after('banner_url');
                }
                if (!Schema::hasColumn('collections', 'hero_subtitle')) {
                    $table->string('hero_subtitle')->nullable()->after('show_in_hero');
                }
                if (!Schema::hasColumn('collections', 'hero_button_text')) {
                    $table->string('hero_button_text')->nullable()->after('hero_subtitle');
                }
            });
        }
    }

    public function down(): void
    {
        if (Schema::hasTable('collections')) {
            Schema::table('collections', function (Blueprint $table) {
                if (Schema::hasColumn('collections', 'show_in_hero')) {
                    $table->dropColumn('show_in_hero');
                }
                if (Schema::hasColumn('collections', 'hero_subtitle')) {
                    $table->dropColumn('hero_subtitle');
                }
                if (Schema::hasColumn('collections', 'hero_button_text')) {
                    $table->dropColumn('hero_button_text');
                }
            });
        }
    }
};
