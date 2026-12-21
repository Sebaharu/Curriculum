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
           ['name' => 'Sebastian Reyes', 'email' => 'uno@cv.test', 'foto' => 'img/uno.jpeg', 'titulo' => 'Desarrollador Back-End', 'formacion' => 'IngenierÃ­a en InformÃ¡tica - Universidad'],
           ['name' => 'Benjamin Moya', 'email' => 'dos@cv.test', 'foto' => 'img/dos.jpeg', 'titulo' => 'Desarrollador Front-End', 'formacion' => 'IngenierÃ­a en InformÃ¡tica - Universidad'],
           ['name' => 'Benjamin Osorio', 'email' => 'tres@cv.test', 'foto' => 'img/tres.jpeg', 'titulo' => 'Desarrollador Web', 'formacion' => 'IngenierÃ­a en InformÃ¡tica - Universidad'],
        ];

        foreach ($integrantes as $d) {
            $user = User::updateOrCreate(
                ['email' => $d['email']],
                ['name' => $d['name'], 'password' => Hash::make('password123')]
            );

            $perfil = $user->perfil()->updateOrCreate([], [
                'titulo' => $d['titulo'],
                'descripcion' => 'DescripciÃ³n profesional de ' . $d['name'],
                'formacion' => $d['formacion'],
                'email_contacto' => $d['email'], 'foto' => $d['foto'],
            ]);

            if ($perfil->cursos()->count() === 0) {
                $perfil->cursos()->create(['nombre' => 'ProgramaciÃ³n Web', 'institucion' => 'Universidad']);
                $perfil->habilidades()->create(['nombre' => 'PHP', 'nivel' => 'Intermedio']);
                $perfil->habilidades()->create(['nombre' => 'JavaScript', 'nivel' => 'Intermedio']);
                $perfil->proyectos()->create(['titulo' => 'CV Digital', 'descripcion' => 'Proyecto final']);
            }
        }
    }
    
}

