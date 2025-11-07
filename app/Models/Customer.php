<?php

namespace App\Models;

use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Customer extends Authenticatable
{
    use HasFactory, Notifiable;

    protected $table = 'customers';
    protected $primaryKey = 'id_customer';

    protected $fillable = [
        'nama_customer',
        'nis',
        'email',
        'password',
        'alamat',
    ];

    protected $hidden = ['password'];

    public function transactions()
    {
        return $this->hasMany(Transaksi::class, 'id_customer');
    }

    public function ratings()
    {
        return $this->hasMany(Rating_Review::class, 'id_customer');
    }

    public function notifications()
    {
        return $this->hasMany(Notification::class, 'id_customer');
    }

    public function carts()
    {
        return $this->hasMany(Cart::class, 'id_customer');
    }
}
