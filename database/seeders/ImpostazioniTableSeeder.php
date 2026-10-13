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
        ])->save();
    }
}
