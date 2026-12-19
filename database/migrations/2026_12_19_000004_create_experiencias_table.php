<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void {
        Schema::create('experiencias', function (Blueprint $t) {
            $t->id();
            $t->foreignId('perfil_id')->constrained('perfiles')->cascadeOnDelete();
            $t->string('cargo');
            $t->string('empresa');
            $t->date('fecha_inicio')->nullable();
            $t->date('fecha_fin')->nullable();
            $t->text('descripcion')->nullable();
            $t->timestamps();
        });
    }
    public function down(): void { Schema::dropIfExists('experiencias'); }
};