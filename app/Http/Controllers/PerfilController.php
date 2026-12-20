<?php
namespace App\Http\Controllers;

use App\Models\Perfil;
use Illuminate\Http\Request;

class PerfilController extends Controller
{
    public function index()
    {
        return Perfil::with('user:id,name')->get();
    }

    public function show($id)
    {
        return Perfil::with(['user:id,name','cursos','habilidades','experiencias','proyectos'])
            ->findOrFail($id);
    }

    public function update(Request $request, $id)
    {
        $perfil = Perfil::findOrFail($id);
        if ($perfil->user_id !== auth('api')->id()) {
            return response()->json(['message' => 'No autorizado'], 403);
        }

        $data = $request->validate([
            'titulo' => 'sometimes|string|max:255',
            'descripcion' => 'sometimes|nullable|string',
            'formacion' => 'sometimes|nullable|string',
            'foto' => 'sometimes|nullable|string|max:255',
            'email_contacto' => 'sometimes|nullable|email',
            'telefono' => 'sometimes|nullable|string|max:50',
        ]);

        $perfil->update($data);
        return $perfil;
    }
}