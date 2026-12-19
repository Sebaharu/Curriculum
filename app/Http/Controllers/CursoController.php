<?php
namespace App\Http\Controllers;

use App\Models\Curso;
use Illuminate\Http\Request;

class CursoController extends Controller
{
    public function index(Request $request)
    {
        $q = Curso::query();
        if ($request->filled('perfil_id')) {
            $q->where('perfil_id', $request->perfil_id);
        }
        return $q->get();
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'nombre' => 'required|string|max:255',
            'institucion' => 'nullable|string|max:255',
            'fecha' => 'nullable|date',
        ]);

        $perfil = auth('api')->user()->perfil;
        return response()->json($perfil->cursos()->create($data), 201);
    }

    public function update(Request $request, $id)
    {
        $curso = Curso::findOrFail($id);
        if ($curso->perfil_id !== auth('api')->user()->perfil->id) {
            return response()->json(['message' => 'No autorizado'], 403);
        }

        $data = $request->validate([
            'nombre' => 'sometimes|string|max:255',
            'institucion' => 'sometimes|nullable|string|max:255',
            'fecha' => 'sometimes|nullable|date',
        ]);

        $curso->update($data);
        return $curso;
    }

    public function destroy($id)
    {
        $curso = Curso::findOrFail($id);
        if ($curso->perfil_id !== auth('api')->user()->perfil->id) {
            return response()->json(['message' => 'No autorizado'], 403);
        }

        $curso->delete();
        return response()->json(['message' => 'Eliminado']);
    }
}