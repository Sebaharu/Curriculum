<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Proyecto extends Model
{
    protected $table = 'proyectos';
    protected $fillable = ['perfil_id','titulo','descripcion','url'];
    public function perfil() { return $this->belongsTo(Perfil::class); }
}