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
        Schema::create('rating__reviews', function (Blueprint $table) {
            $table->id('id_rating');
            $table->foreignId('id_products')->constrained('products','id_products')->onDelete('cascade');
            $table->foreignId('id_customer')->constrained('customers','id_customer')->onDelete('cascade');
            $table->foreignId('id_transaksi')->nullable()->constrained('transaksis','id_transaksi')->onDelete('set null');
            $table->integer('rating')->check('rating >= 1 and rating <= 5');
            $table->text('review')->nullable();
            $table->timestamps();

        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('rating__reviews');
    }
};
