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
        Schema::create('transaksis', function (Blueprint $table) {
           $table->id('id_transaksi');
    $table->foreignId('id_customer')->constrained('customers', 'id_customer')->onDelete('cascade');
    $table->foreignId('id_admin')->nullable()->constrained('admins', 'id_admin')->onDelete('set null');
    $table->decimal('total_harga', 12, 2);
    $table->enum('metode_pembayaran', ['tunai','kartu_debit','kartu_kredit','e_wallet']);
    $table->enum('status_transaksi', ['pending','diproses','selesai','batal'])->default('pending');
    $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('transaksis');
    }
};
