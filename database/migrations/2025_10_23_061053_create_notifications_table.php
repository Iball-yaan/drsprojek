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
        Schema::create('notifications', function (Blueprint $table) {
    $table->id('id_notifikasication');
    $table->foreignId('id_customer')->nullable()->constrained('customers','id_customer')->onDelete('cascade');
    $table->foreignId('id_admin')->nullable()->constrained('admins','id_admin')->onDelete('cascade');
    $table->string('judul', 100);
    $table->text('pesan');
    $table->enum('tipe', ['pesanan','pembayaran','info','sistem']);
    $table->enum('status', ['Belum_dibaca','Sedang Diproses','Siap Diambil','Ditunda'])->default('Belum_dibaca');
    $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('notifications');
    }
};
