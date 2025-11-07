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
        Schema::create('products', function (Blueprint $table) {
    $table->id('id_products');
    $table->string('nama_produk', 100);
    $table->text('deskripsi')->nullable();
    $table->decimal('harga', 10, 2);
    $table->integer('stok')->default(0);
    $table->string('gambar', 255)->nullable();
    $table->foreignId('id_admin')->constrained('admins', 'id_admin')->onDelete('cascade');
    $table->foreignId('id_categories')->nullable()->constrained('categories', 'id_categories')->onDelete('set null');
    $table->decimal('rating', 3, 2)->default(0);
    $table->integer('jumlah_rating')->default(0);
    $table->boolean('is_rekomendasi')->default(false);
    $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('products');
    }
};
