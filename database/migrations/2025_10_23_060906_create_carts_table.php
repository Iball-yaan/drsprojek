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
        Schema::create('carts', function (Blueprint $table) {
 $table->id('id_cart');
    $table->foreignId('id_customer')->constrained('customers','id_customer')->onDelete('cascade');
    $table->foreignId('id_products')->constrained('products','id_products')->onDelete('cascade');
    $table->integer('jumlah')->default(1);
    $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('carts');
    }
};
