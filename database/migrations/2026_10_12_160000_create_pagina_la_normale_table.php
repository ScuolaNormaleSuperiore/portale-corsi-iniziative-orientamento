<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('pagina_la_normale', function (Blueprint $table) {
            $table->id();
            $table->string('titolo_it')->nullable();
            $table->text('sottotitolo_it')->nullable();
            $table->longText('intro_it')->nullable();
            $table->string('aree_titolo_it')->nullable();
            $table->text('aree_sottotitolo_it')->nullable();
            $table->string('cta_titolo_it')->nullable();
            $table->text('cta_testo_it')->nullable();
            $table->string('cta_primario_testo')->nullable();
            $table->string('cta_primario_link')->nullable();
            $table->string('cta_secondario_testo')->nullable();
            $table->string('cta_secondario_link')->nullable();
            $table->boolean('attivo')->default(1);
            $table->nullableTimestamps();
            $table->nullableOwnerships();
        });

        Schema::create('pagina_la_normale_statistiche', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('pagina_la_normale_id');
            $table->string('valore')->nullable();
            $table->string('etichetta_it')->nullable();
            $table->unsignedInteger('ordine')->nullable();
            $table->nullableTimestamps();
            $table->nullableOwnerships();

            $table->foreign('pagina_la_normale_id')
                ->references('id')
                ->on('pagina_la_normale')
                ->cascadeOnDelete();
        });

        Schema::create('pagina_la_normale_aree', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('pagina_la_normale_id');
            $table->string('titolo_it')->nullable();
            $table->text('testo_it')->nullable();
            $table->unsignedInteger('ordine')->nullable();
            $table->nullableTimestamps();
            $table->nullableOwnerships();

            $table->foreign('pagina_la_normale_id')
                ->references('id')
                ->on('pagina_la_normale')
                ->cascadeOnDelete();
        });

        Schema::create('pagina_la_normale_sezioni', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('pagina_la_normale_id');
            $table->string('codice')->nullable();
            $table->string('eyebrow_it')->nullable();
            $table->string('titolo_it')->nullable();
            $table->longText('testo_it')->nullable();
            $table->string('link_testo')->nullable();
            $table->string('link')->nullable();
            $table->string('layout')->default('text_image');
            $table->unsignedInteger('ordine')->nullable();
            $table->nullableTimestamps();
            $table->nullableOwnerships();

            $table->foreign('pagina_la_normale_id')
                ->references('id')
                ->on('pagina_la_normale')
                ->cascadeOnDelete();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('pagina_la_normale_sezioni');
        Schema::dropIfExists('pagina_la_normale_aree');
        Schema::dropIfExists('pagina_la_normale_statistiche');
        Schema::dropIfExists('pagina_la_normale');
    }
};
