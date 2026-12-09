<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    /**
     * Link social gestibili da Impostazioni, precompilati con quelli finora scritti nel codice.
     */
    private const DEFAULT_LINKS = [
        'social_instagram_url' => 'https://www.instagram.com/scuolanormale',
        'social_bluesky_url' => 'https://bsky.app/profile/sns.it',
        'social_linkedin_url' => 'https://www.linkedin.com/school/scuola-normale-superiore/',
        'social_facebook_url' => 'https://www.facebook.com/scuolanormale',
        'social_youtube_url' => 'https://www.youtube.com/user/ScuolaNormale',
    ];

    public function up(): void
    {
        Schema::table('impostazioni', function (Blueprint $table) {
            $table->boolean('social_attivi')->default(true)->after('fascia_partner_attiva');
            $after = 'social_attivi';
            foreach (array_keys(self::DEFAULT_LINKS) as $column) {
                $table->string($column, 500)->nullable()->after($after);
                $after = $column;
            }
        });

        DB::table('impostazioni')->update(self::DEFAULT_LINKS);
    }

    public function down(): void
    {
        Schema::table('impostazioni', function (Blueprint $table) {
            $table->dropColumn(['social_attivi', ...array_keys(self::DEFAULT_LINKS)]);
        });
    }
};
