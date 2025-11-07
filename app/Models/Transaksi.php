<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Transaksi extends Model
{
    use HasFactory;

    protected $table = 'transactions';
    protected $primaryKey = 'id_transaksi';

    protected $fillable = [
        'id_customer',
        'id_admin',
        'tanggal_transaksi',
        'total_harga',
        'metode_pembayaran',
        'status_transaksi',
        'catatan',
        'waktu_pengambilan',
    ];

    public function customer()
    {
        return $this->belongsTo(Customer::class, 'id_customer');
    }

    public function admin()
    {
        return $this->belongsTo(Admin::class, 'id_admin');
    }

    public function details()
    {
        return $this->hasMany(Detail_Transaksi::class, 'id_transaksi');
    }

    public function payment()
    {
        return $this->hasOne(Payment::class, 'id_transaksi');
    }

    public function tracking()
    {
        return $this->hasMany(Order_Tracking::class, 'id_transaksi');
    }

    public function ratings()
    {
        return $this->hasMany(Rating_Review::class, 'id_transaksi');
    }
}
