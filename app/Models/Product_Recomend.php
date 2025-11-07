<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Product_Recomend extends Model
{
    use HasFactory;

    protected $table = 'product_recommend';
    protected $primaryKey = 'id_rekomend';

    protected $fillable = [
        'id_products',
        'tipe_rekomend',
        'prioritas',
        'tanggal_mulai',
        'tanggal_selesai',
    ];

    public function product()
    {
        return $this->belongsTo(Product::class, 'id_products');
    }
}
