<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Payment extends Model
{
    use HasFactory;

    protected $table = 'payments';
    protected $primaryKey = 'id_payment';

    protected $fillable = [
        'id_transaksi',
        'transaction_id',
        'order_id',
        'gross_amount',
        'payment_type',
        'payment_status',
        'fraud_status',
        'response_code',
        'response_message',
        'midtrans_response',
    ];

    protected $casts = [
        'midtrans_response' => 'array',
    ];

    public function transaction()
    {
        return $this->belongsTo(Transaksi::class, 'id_transaksi');
    }
}
