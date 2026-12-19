<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void {
        Schema::create('habilidades', function (Blueprint $t) {
            $t->id();
            $t->foreignId('perfil_id')->constrained('perfiles')->cascadeOnDelete();
            $t->string('nombre');
            $t->string('nivel')->nullable();
            $t->timestamps();
        });
    }
    public function down(): void { Schema::dropIfExists('habilidades'); }
};