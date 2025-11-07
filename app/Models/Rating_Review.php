<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Rating_Review extends Model
{
    use HasFactory;

    protected $table = 'rating_reviews';
    protected $primaryKey = 'id_rating';

    protected $fillable = [
        'id_products',
        'id_customer',
        'id_transaksi',
        'rating',
        'review',
    ];

    public function product()
    {
        return $this->belongsTo(Product::class, 'id_products');
    }

    public function customer()
    {
        return $this->belongsTo(Customer::class, 'id_customer');
    }

    public function transaction()
    {
        return $this->belongsTo(Transaksi::class, 'id_transaksi');
    }
}
