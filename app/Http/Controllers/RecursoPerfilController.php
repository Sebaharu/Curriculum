<?php
namespace App\Http\Controllers;

use Illuminate\Http\Request;

abstract class RecursoPerfilController extends Controller
{
    abstract protected function modelo(): string;
    abstract protected function reglas(): array;

    public function index(Request $request)
    {
        $q = ($this->modelo())::query();
        if ($request->filled('perfil_id')) {
            $q->where('perfil_id', $request->perfil_id);
        }
        return $q->get();
    }

    public function store(Request $request)
    {
        $data = $request->validate($this->reglas());
        $perfil = auth('api')->user()->perfil;
        $item = ($this->modelo())::create($data + ['perfil_id' => $perfil->id]);
        return response()->json($item, 201);
    }

    public function update(Request $request, $id)
    {
        $item = ($this->modelo())::findOrFail($id);
        if ($item->perfil_id !== auth('api')->user()->perfil->id) {
            return response()->json(['message' => 'No autorizado'], 403);
        }
        $reglas = collect($this->reglas())
            ->map(fn ($r) => 'sometimes|' . $r)
            ->all();
        $item->update($request->validate($reglas));
        return $item;
    }

    public function destroy($id)
    {
        $item = ($this->modelo())::findOrFail($id);
        if ($item->perfil_id !== auth('api')->user()->perfil->id) {
            return response()->json(['message' => 'No autorizado'], 403);
        }
        $item->delete();
        return response()->json(['message' => 'Eliminado']);
    }
}