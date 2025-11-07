<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('product__recomends', function (Blueprint $table) {
            $table->id('id_recomend');
    $table->foreignId('id_products')->constrained('products','id_products')->onDelete('cascade');
    $table->enum('tipe_rekomendasi', ['best_seller','trending','promo']);
    $table->timestamps();

        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('product__recomends');
    }
};
