<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Product extends Model
{
    use HasFactory;

    protected $table = 'products';
    protected $primaryKey = 'id_products';

    protected $fillable = [
        'nama_produk',
        'deskripsi',
        'harga',
        'stok',
        'gambar',
        'id_admin',
        'id_categories',
        'rating',
        'jumlah_rating',
        'is_rekomendasi',
    ];

    public function admin()
    {
        return $this->belongsTo(Admin::class, 'id_admin');
    }

    public function category()
    {
        return $this->belongsTo(Category::class, 'id_categories');
    }

    public function details()
    {
        return $this->hasMany(Detail_Transaksi::class, 'id_products');
    }

    public function ratings()
    {
        return $this->hasMany(Rating_Review::class, 'id_products');
    }

    public function recommendations()
    {
        return $this->hasMany(Product_Recomend::class, 'id_products');
    }

    public function carts()
    {
        return $this->hasMany(Cart::class, 'id_products');
    }
}
