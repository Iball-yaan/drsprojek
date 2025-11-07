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
        Schema::create('order__trackings', function (Blueprint $table) {
                $table->id('id_tracking');
    $table->foreignId('id_transaksi')->constrained('transaksis','id_transaksi')->onDelete('cascade');
    $table->string('status_sesudah', 50);
    $table->text('keterangan')->nullable();
    $table->timestamps();

        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('order__trackings');
    }
};
