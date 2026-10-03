<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        if (Schema::hasTable('products')) {
            Schema::table('products', function (Blueprint $table) {
                if (!Schema::hasColumn('products', 'product_type')) {
                    $table->string('product_type', 50)->nullable()->after('category_id');
                }
                if (!Schema::hasColumn('products', 'size_type')) {
                    $table->string('size_type', 50)->nullable()->after('product_type');
                }
            });
        }

        // Clean up any ethnic-wear category or products if present
        $ethnicCat = DB::table('categories')->where('slug', 'ethnic-wear')->first();
        if ($ethnicCat) {
            DB::table('products')->where('category_id', $ethnicCat->id)->delete();
            DB::table('categories')->where('id', $ethnicCat->id)->delete();
        }

        // Upgrade existing products: map product_type, size_type, and variant sizes
        $products = DB::table('products')->get();
        foreach ($products as $prod) {
            $nameLower = strtolower($prod->name);
            $slugLower = strtolower($prod->slug);

            $productType = 'earrings';
            $sizeType = 'one_size';

            if (str_contains($nameLower, 'ring') || str_contains($slugLower, 'ring')) {
                $productType = 'ring';
                $sizeType = 'ring_size';
            } elseif (str_contains($nameLower, 'bracelet') || str_contains($slugLower, 'bracelet') || str_contains($nameLower, 'bangle')) {
                $productType = 'bracelet';
                $sizeType = 'bracelet_size';
            } elseif (str_contains($nameLower, 'necklace') || str_contains($slugLower, 'necklace')) {
                $productType = 'necklace';
                $sizeType = 'necklace_length';
            } elseif (str_contains($nameLower, 'chain') || str_contains($slugLower, 'chain')) {
                $productType = 'chain';
                $sizeType = 'chain_length';
            } elseif (str_contains($nameLower, 'anklet') || str_contains($slugLower, 'anklet')) {
                $productType = 'anklet';
                $sizeType = 'anklet_size';
            } elseif (str_contains($nameLower, 'choker') || str_contains($slugLower, 'choker')) {
                $productType = 'choker';
                $sizeType = 'choker_length';
            } elseif (str_contains($nameLower, 'jhumka') || str_contains($nameLower, 'stud') || str_contains($nameLower, 'hoop') || str_contains($nameLower, 'earring')) {
                $productType = 'earrings';
                $sizeType = 'one_size';
            } elseif (str_contains($nameLower, 'watch')) {
                $productType = 'watch';
                $sizeType = 'watch_size';
            }

            DB::table('products')->where('id', $prod->id)->update([
                'product_type' => $productType,
                'size_type' => $sizeType,
            ]);

            // Update variants for this product if size is clothing size
            $variants = DB::table('product_variants')->where('product_id', $prod->id)->get();
            foreach ($variants as $v) {
                $sizeVal = trim($v->size);
                if (in_array(strtoupper($sizeVal), ['S', 'M', 'L', 'XL', 'XS', 'XXL', 'FREE SIZE', 'STANDARD', 'FREE'])) {
                    $newSize = 'One Size';
                    if ($productType === 'ring') {
                        $newSize = '7';
                    } elseif ($productType === 'bracelet') {
                        $newSize = '7.5"';
                    } elseif ($productType === 'necklace' || $productType === 'chain') {
                        $newSize = '18"';
                    } elseif ($productType === 'choker') {
                        $newSize = '14"';
                    } elseif ($productType === 'anklet') {
                        $newSize = '9"';
                    }

                    DB::table('product_variants')->where('id', $v->id)->update([
                        'size' => $newSize,
                    ]);
                }
            }
        }
    }

    public function down(): void
    {
        if (Schema::hasTable('products')) {
            Schema::table('products', function (Blueprint $table) {
                if (Schema::hasColumn('products', 'product_type')) {
                    $table->dropColumn('product_type');
                }
                if (Schema::hasColumn('products', 'size_type')) {
                    $table->dropColumn('size_type');
                }
            });
        }
    }
};
