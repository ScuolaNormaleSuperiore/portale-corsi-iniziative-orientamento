<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {

    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('orari', function (Blueprint $table) {
            $table->id();
            $table->string('tipo');
            $table->string('giorno');
            $table->string('orario1_inizio')->nullable();
            $table->string('orario1_fine')->nullable();
            $table->string('orario2_inizio')->nullable();
            $table->string('orario2_fine')->nullable();
            $table->unique(['tipo', 'giorno']);
            $table->nullableTimestamps();
            $table->nullableOwnerships();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::drop('orari');
    }

};
