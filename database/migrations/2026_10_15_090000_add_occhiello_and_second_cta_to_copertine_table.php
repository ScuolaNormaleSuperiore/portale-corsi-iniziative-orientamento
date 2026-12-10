<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::table('copertine', function (Blueprint $table) {
            $table->string('occhiello_it')->nullable()->after('titolo_it');
            $table->string('call_to_action_2')->nullable()->after('link');
            $table->string('link_2')->nullable()->after('call_to_action_2');
        });
    }

    public function down(): void
    {
        Schema::table('copertine', function (Blueprint $table) {
            $table->dropColumn(['occhiello_it', 'call_to_action_2', 'link_2']);
        });
    }
};
