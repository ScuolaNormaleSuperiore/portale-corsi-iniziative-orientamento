<?php

namespace Database\Seeders;

use App\Models\Copertina;
use App\Models\Foto;
use App\Models\PaginaLaNormale;
use App\Models\PaginaLaNormaleSezione;
use Illuminate\Database\Seeder;
use Illuminate\Filesystem\Filesystem;
use Illuminate\Support\Arr;
use Illuminate\Support\Str;

class CopertinaTableSeeder extends Seeder
{
    public function run(): void
    {


        $files = new Filesystem();

        $copertina = Copertina::find(1);
        if ($copertina) {
            $fotos = $copertina->fotos;
            foreach ($fotos as $foto) {
                $foto->delete();
            }
            $copertina->delete();

        }
        $copertina = Copertina::query()->firstOrCreate(['id' => 1]);

        $saved = $copertina->fill([
            'titolo_it' => "Scopri il tuo futuro, costruisci l'eccellenza.",
            'sottotitolo_it' => "Entra nella Normale: attività, corsi residenziali, incontri e opportunità di orientamento per studentesse e studenti delle scuole superiori.",
            'occhiello_it' => 'Corsi residenziali 2026 · Scadenza 11 maggio',
            'call_to_action' => 'Candidati ai corsi residenziali',
            'link' => '/orientamento',
            'call_to_action_2' => 'Contatta i tuoi studenti tutor',
            'link_2' => '/sprtello-studenti',
            'attivo' => 1,
        ])->save();


        $fotonames = [
            'hero.jpg' => 'Cerimonia di ammissione · Scuola Normale Superiore',
        ];

        if ($saved) {
            $i = 0;
            foreach ($fotonames as  $fotoname => $nome) {
                $fotofile = resource_path('documenti/seeder_files/la_normale_fotos/'.$fotoname);
                if ($files->exists($fotofile)) {
                    $foto = Foto::create([
                        'ext' => Str::afterLast($fotoname,'.'),
                        'nome' => $nome,
                        'ordine' => $i,
                        'mediable_type' => PaginaLaNormale::class,
                        'mediable_id' => $copertina->getKey(),
                    ]);
                    $fotoAbsoluteFile = $foto->getResourcePathAttribute();
                    $files->copy($fotofile,storage_path($fotoAbsoluteFile));
                    $i++;
                }
            }
        }

    }
}
