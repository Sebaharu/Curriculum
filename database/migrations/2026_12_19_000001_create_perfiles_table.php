<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void {
        Schema::create('perfiles', function (Blueprint $t) {
            $t->id();
            $t->foreignId('user_id')->unique()->constrained()->cascadeOnDelete();
            $t->string('titulo')->nullable();
            $t->text('descripcion')->nullable();
            $t->string('foto')->nullable();
            $t->string('email_contacto')->nullable();
            $t->string('telefono')->nullable();
            $t->timestamps();
        });
    }
    public function down(): void { Schema::dropIfExists('perfiles'); }
};