<?php
namespace App\Http\Controllers;

use App\Models\Experiencia;

class ExperienciaController extends RecursoPerfilController
{
    protected function modelo(): string { return Experiencia::class; }
    protected function reglas(): array
    {
        return [
            'cargo' => 'required|string|max:255',
            'empresa' => 'required|string|max:255',
            'fecha_inicio' => 'nullable|date',
            'fecha_fin' => 'nullable|date',
            'descripcion' => 'nullable|string',
        ];
    }
}