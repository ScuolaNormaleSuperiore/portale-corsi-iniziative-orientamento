<?php

namespace Database\Seeders;

use App\Models\Impostazioni;
use Illuminate\Database\Seeder;

class ImpostazioniTableSeeder extends Seeder
{
    public function run(): void
    {
        $impostazioni = Impostazioni::query()->firstOrCreate(['id' => 1]);

        $impostazioni->fill([
            'news_attive' => 1,
            'eventi_attivi' => 1,
            'hero_overlay_opacity' => 45,
            'hero_la_normale_overlay_opacity' => 68,
            'brand_titolo' => null,
            'brand_tagline' => null,
            'fascia_partner_attiva' => 1,
            'media_policy_url' => null,
            'logo' => null,
        ])->save();
    }
}
