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
        Schema::create('struks', function (Blueprint $table) {
          $table->id('id_struk');
    $table->foreignId('id_transaksi')->unique()->constrained('transaksis','id_transaksi')->onDelete('cascade');
    $table->timestamp('tanggal_cetak')->useCurrent();
    $table->string('file_struk', 255)->nullable();
    $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('struks');
    }
};
