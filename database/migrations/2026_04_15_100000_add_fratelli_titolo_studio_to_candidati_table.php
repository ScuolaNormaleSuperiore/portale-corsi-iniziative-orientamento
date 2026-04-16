<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('candidati', function (Blueprint $table) {
            $table->unsignedBigInteger('frat1_titolo_studio_id')->nullable()->index();
            $table->foreign('frat1_titolo_studio_id')->references('id')->on('titoli_studio')->onDelete('cascade')->onUpdate('cascade');

            $table->unsignedBigInteger('frat2_titolo_studio_id')->nullable()->index();
            $table->foreign('frat2_titolo_studio_id')->references('id')->on('titoli_studio')->onDelete('cascade')->onUpdate('cascade');

            $table->unsignedBigInteger('frat3_titolo_studio_id')->nullable()->index();
            $table->foreign('frat3_titolo_studio_id')->references('id')->on('titoli_studio')->onDelete('cascade')->onUpdate('cascade');
        });
    }

    public function down(): void
    {
        Schema::table('candidati', function (Blueprint $table) {
            $table->dropForeign(['frat1_titolo_studio_id']);
            $table->dropForeign(['frat2_titolo_studio_id']);
            $table->dropForeign(['frat3_titolo_studio_id']);

            $table->dropColumn([
                'frat1_titolo_studio_id',
                'frat2_titolo_studio_id',
                'frat3_titolo_studio_id',
            ]);
        });
    }
};
