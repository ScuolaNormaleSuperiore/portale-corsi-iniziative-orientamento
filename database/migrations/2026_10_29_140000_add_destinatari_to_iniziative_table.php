<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('iniziative', function (Blueprint $table) {
            $table->string('destinatari', 255)->nullable()->after('titolo');
        });
    }

    public function down(): void
    {
        Schema::table('iniziative', function (Blueprint $table) {
            $table->dropColumn('destinatari');
        });
    }
};
