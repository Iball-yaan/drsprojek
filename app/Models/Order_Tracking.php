<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Order_Tracking extends Model
{
    use HasFactory;

    protected $table = 'orders_tracking';
    protected $primaryKey = 'id_tracking';

    protected $fillable = [
        'id_transaksi',
        'status_sebelum',
        'status_sesudah',
        'keterangan',
    ];

    public function transaction()
    {
        return $this->belongsTo(Transaksi::class, 'id_transaksi');
    }
}
