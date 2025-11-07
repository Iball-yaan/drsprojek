<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Category extends Model
{
    use HasFactory;

    protected $table = 'categories';
    protected $primaryKey = 'id_categories';

    protected $fillable = [
        'nama_kategori',
        'deskripsi',
        'icon',
    ];

    public function products()
    {
        return $this->hasMany(Product::class, 'id_categories');
    }
}
