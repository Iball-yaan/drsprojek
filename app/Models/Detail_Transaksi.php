<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Detail_Transaksi extends Model
{
    use HasFactory;

    protected $table = 'detail_transaksi';
    protected $primaryKey = 'id_detail';

    protected $fillable = [
        'id_transaksi',
        'id_products',
        'jumlah',
        'subtotal',
    ];

    public function transaction()
    {
        return $this->belongsTo(Transaksi::class, 'id_transaksi');
    }

    public function product()
    {
        return $this->belongsTo(Product::class, 'id_products');
    }
}
