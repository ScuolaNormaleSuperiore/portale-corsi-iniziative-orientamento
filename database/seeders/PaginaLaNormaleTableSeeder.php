<?php

namespace Database\Seeders;

use App\Models\Foto;
use App\Models\PaginaLaNormale;
use App\Models\PaginaLaNormaleSezione;
use Illuminate\Database\Seeder;
use Illuminate\Filesystem\Filesystem;
use Illuminate\Support\Arr;
use Illuminate\Support\Str;

class PaginaLaNormaleTableSeeder extends Seeder
{
    public function run(): void
    {


        $files = new Filesystem();

        $pagina = PaginaLaNormale::find(1);
        if ($pagina) {
            $fotos = $pagina->fotos;
            foreach ($fotos as $foto) {
                $foto->delete();
            }
            $pagina->delete();

        }
        $pagina = PaginaLaNormale::query()->firstOrCreate(['id' => 1]);

        $saved = $pagina->fill([
            'titolo_it' => "Che cos'è la Scuola Normale Superiore",
            'sottotitolo_it' => "Un'università pubblica dove l'eccellenza della ricerca incontra una comunità accademica aperta, gratuita e selettiva per merito.",
            'intro_it' => '<p>La Scuola Normale Superiore è un istituto universitario pubblico a statuto speciale, fondato a Pisa nel 1810. Offre un percorso di studi <strong>gratuito</strong> — vitto, alloggio e tasse sono a carico della Scuola — riservato a chi supera una selezione basata esclusivamente sul <strong>merito</strong>.</p>'
                . '<p>Gli allievi e le allieve seguono in parallelo i corsi dell\'Università di Pisa e i corsi interni della Normale, vivendo in collegio in una comunità intellettuale internazionale. La Scuola considera l\'orientamento un elemento centrale per riconoscere e valorizzare il talento di ogni persona.</p>',
            'aree_titolo_it' => 'Le tre aree disciplinari',
            'aree_sottotitolo_it' => 'Il corso ordinario e il corso PhD si articolano in tre classi accademiche.',
            'cta_titolo_it' => 'Pensi che la Normale possa fare per te?',
            'cta_testo_it' => 'Partecipa a un corso di orientamento o parla con chi ci studia già: il modo migliore per capirlo è viverla.',
            'cta_primario_testo' => 'Candidati ai corsi',
            'cta_primario_link' => '/candidature',
            'cta_secondario_testo' => 'Parla con un tutor',
            'cta_secondario_link' => '/sportello-studenti',
            'attivo' => 1,
        ])->save();


        $fotonames = [
            'Hero' => 'hero.jpg',
            'Sezione 1' => 'vivere.jpg',
            'Sezione 2' => 'ricerca.jpg',
            'Sezione 3' => 'missione.jpg',
        ];

        if ($saved) {
            $i = 0;
            foreach ($fotonames as $nome => $fotoname) {
                $fotofile = resource_path('documenti/seeder_files/la_normale_fotos/'.$fotoname);
                if ($files->exists($fotofile)) {
                    $foto = Foto::create([
                        'ext' => Str::afterLast($fotoname,'.'),
                        'nome' => $nome,
                        'ordine' => $i,
                        'mediable_type' => PaginaLaNormale::class,
                        'mediable_id' => $pagina->getKey(),
                    ]);
                    $fotoAbsoluteFile = $foto->getResourcePathAttribute();
                    $files->copy($fotofile,storage_path($fotoAbsoluteFile));
                    $i++;
                }
            }
        }

        if ($pagina->statistiche()->count() === 0) {
            foreach ([
                ['valore' => '1810', 'etichetta_it' => 'Anno di fondazione', 'ordine' => 1],
                ['valore' => '600+', 'etichetta_it' => 'Allievi e allieve', 'ordine' => 2],
                ['valore' => '1:8', 'etichetta_it' => 'Rapporto docenti/allievi', 'ordine' => 3],
                ['valore' => '3', 'etichetta_it' => 'Classi accademiche', 'ordine' => 4],
            ] as $stat) {
                $pagina->statistiche()->create($stat);
            }
        }

        if ($pagina->sezioni()->count() === 0) {
            $pagina->sezioni()->createMany([
                [
                    'codice' => 'Sezione 1',
                    'eyebrow_it' => 'Una comunità di studio',
                    'titolo_it' => 'Vivere e studiare in collegio',
                    'testo_it' => '<p>Alla Normale lo studio non finisce in aula: si studia, si discute e si vive insieme. I collegi sono il cuore della vita della Scuola, dove allievi di tutte le discipline si confrontano ogni giorno.</p>'
                        . '<p>Ragazzi e ragazze provenienti da diversi luoghi d\'Italia e del mondo, con percorsi ed esperienze differenti, costruiscono qui legami che durano una vita.</p>',
                    'layout' => PaginaLaNormaleSezione::LAYOUT_TEXT_IMAGE,
                    'ordine' => 1,
                ],
                [
                    'codice' => 'Sezione 2',
                    'eyebrow_it' => 'Ricerca',
                    'titolo_it' => 'Dove la ricerca è di casa',
                    'testo_it' => '<p>Fin dal primo anno, allievi e allieve entrano in contatto con la ricerca avanzata, affiancando docenti e ricercatori nei laboratori e nei seminari.</p>'
                        . '<p>La Normale fa parte di una rete internazionale di università e centri di ricerca, e tra le persone che vi hanno studiato si contano premi Nobel, medaglie Fields e figure di primo piano della cultura italiana.</p>',
                    'link_testo' => 'Scopri le attività di orientamento',
                    'link' => '/orientamento',
                    'layout' => PaginaLaNormaleSezione::LAYOUT_IMAGE_TEXT,
                    'ordine' => 2,
                ],
                [
                    'codice' => 'Sezione 3',
                    'eyebrow_it' => 'Terza Missione',
                    'titolo_it' => 'Terza Missione',
                    'testo_it' => '...',
//                    'link_testo' => 'Scopri le attività di orientamento',
//                    'link' => '/orientamento',
                    'layout' => PaginaLaNormaleSezione::LAYOUT_TEXT_IMAGE,
                    'ordine' => 3,
                ],
            ]);
        }

        if ($pagina->aree()->count() === 0) {
            foreach ([
                [
                    'titolo_it' => 'Lettere e Filosofia',
                    'testo_it' => "Filologia, letteratura, storia, filosofia, archeologia, storia dell'arte e scienze dell'antichità.",
                    'ordine' => 1,
                ],
                [
                    'titolo_it' => 'Scienze',
                    'testo_it' => 'Matematica, fisica, chimica, biologia, informatica e scienze naturali, in stretto contatto con la ricerca.',
                    'ordine' => 2,
                ],
                [
                    'titolo_it' => 'Scienze politico-sociali',
                    'testo_it' => 'Scienze politiche, sociologia, economia e relazioni internazionali, con uno sguardo interdisciplinare.',
                    'ordine' => 3,
                ],
            ] as $area) {
                $pagina->aree()->create($area);
            }
        }
    }
}
