<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void {
        Schema::create('cursos', function (Blueprint $t) {
            $t->id();
            $t->foreignId('perfil_id')->constrained('perfiles')->cascadeOnDelete();
            $t->string('nombre');
            $t->string('institucion')->nullable();
            $t->date('fecha')->nullable();
            $t->timestamps();
        });
    }
    public function down(): void { Schema::dropIfExists('cursos'); }
};