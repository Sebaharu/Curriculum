<?php
namespace App\Http\Controllers;

use App\Models\Proyecto;

class ProyectoController extends RecursoPerfilController
{
    protected function modelo(): string { return Proyecto::class; }
    protected function reglas(): array
    {
        return [
            'titulo' => 'required|string|max:255',
            'descripcion' => 'nullable|string',
            'url' => 'nullable|string|max:255',
        ];
    }
}