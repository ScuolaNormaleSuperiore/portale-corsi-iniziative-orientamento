<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::table('impostazioni', function (Blueprint $table) {
            $table->unsignedTinyInteger('hero_overlay_opacity')->default(45)->after('eventi_attivi');
            $table->unsignedTinyInteger('hero_la_normale_overlay_opacity')->default(68)->after('hero_overlay_opacity');
            $table->string('brand_titolo', 120)->nullable()->after('hero_la_normale_overlay_opacity');
            $table->string('brand_tagline', 255)->nullable()->after('brand_titolo');
            $table->boolean('fascia_partner_attiva')->default(true)->after('brand_tagline');
            $table->string('media_policy_url', 500)->nullable()->after('fascia_partner_attiva');
            $table->string('logo', 255)->nullable()->after('media_policy_url');
        });
    }

    public function down(): void
    {
        $columns = [
            'hero_overlay_opacity',
            'hero_la_normale_overlay_opacity',
            'brand_titolo',
            'brand_tagline',
            'fascia_partner_attiva',
            'media_policy_url',
        ];

        if (Schema::hasColumn('impostazioni', 'logo')) {
            $columns[] = 'logo';
        }

        Schema::table('impostazioni', function (Blueprint $table) use ($columns) {
            $table->dropColumn($columns);
        });
    }
};