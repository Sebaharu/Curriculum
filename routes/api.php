<?php
use App\Http\Controllers\AuthController;
use App\Http\Controllers\CursoController;
use App\Http\Controllers\PerfilController;
use Illuminate\Support\Facades\Route;

Route::get('/login', function () {
    Route::get('login', fn () => response()->json(['message' => 'No autenticado'], 401))->name('login');
    return response()->json(['message' => 'No autenticado'], 401);
})->name('login');
Route::post('login', [AuthController::class, 'login']);

Route::get('perfiles', [PerfilController::class, 'index']);
Route::get('perfiles/{id}', [PerfilController::class, 'show']);
Route::get('cursos', [CursoController::class, 'index']);

Route::middleware('auth:api')->group(function () {
    Route::post('logout', [AuthController::class, 'logout']);
    Route::get('me', [AuthController::class, 'me']);
    Route::put('perfiles/{id}', [PerfilController::class, 'update']);
    Route::post('cursos', [CursoController::class, 'store']);
    Route::put('cursos/{id}', [CursoController::class, 'update']);
    Route::delete('cursos/{id}', [CursoController::class, 'destroy']);
});