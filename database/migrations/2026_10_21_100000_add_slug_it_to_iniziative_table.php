<?php

use App\Models\Iniziativa;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::table('iniziative', function (Blueprint $table) {
            $table->string('slug_it')->nullable()->after('titolo');
        });

        foreach (Iniziativa::all() as $iniziativa) {
            $titolo = $iniziativa->titolo;
            $iniziativa->titolo .= '-';
            $iniziativa->save();
            $iniziativa->titolo = $titolo;
            $iniziativa->save();
        }
    }

    public function down(): void
    {
        Schema::table('iniziative', function (Blueprint $table) {
            $table->dropColumn('slug_it');
        });
    }
};
