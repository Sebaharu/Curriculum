<?php
namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $integrantes = [
           ['name' => 'Sebastian Reyes', 'email' => 'uno@cv.test', 'titulo' => 'Desarrollador Full Stack', 'formacion' => 'Ingeniería en Informática - Universidad'],
           ['name' => 'Benjamin Moya', 'email' => 'dos@cv.test', 'titulo' => 'Desarrollador Back-End', 'formacion' => 'Ingeniería en Informática - Universidad'],
           ['name' => 'Benjamin Osorio', 'email' => 'tres@cv.test', 'titulo' => 'Desarrollador Web', 'formacion' => 'Ingeniería en Informática - Universidad'],
        ];

        foreach ($integrantes as $d) {
            $user = User::updateOrCreate(
                ['email' => $d['email']],
                ['name' => $d['name'], 'password' => Hash::make('password123')]
            );

            $perfil = $user->perfil()->updateOrCreate([], [
                'titulo' => $d['titulo'],
                'descripcion' => 'Descripción profesional de ' . $d['name'],
                'formacion' => $d['formacion'],
                'email_contacto' => $d['email'],
            ]);

            if ($perfil->cursos()->count() === 0) {
                $perfil->cursos()->create(['nombre' => 'Programación Web', 'institucion' => 'Universidad']);
                $perfil->habilidades()->create(['nombre' => 'PHP', 'nivel' => 'Intermedio']);
                $perfil->habilidades()->create(['nombre' => 'JavaScript', 'nivel' => 'Intermedio']);
                $perfil->proyectos()->create(['titulo' => 'CV Digital', 'descripcion' => 'Proyecto final']);
            }
        }
    }
    
}