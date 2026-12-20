<?php
namespace App\Http\Controllers;

use App\Models\Habilidad;

class HabilidadController extends RecursoPerfilController
{
    protected function modelo(): string { return Habilidad::class; }
    protected function reglas(): array
    {
        return [
            'nombre' => 'required|string|max:255',
            'nivel' => 'nullable|string|max:255',
        ];
    }
}