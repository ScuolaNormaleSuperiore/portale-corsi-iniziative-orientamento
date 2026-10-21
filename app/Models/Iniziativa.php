<?php

namespace App\Models;

use App\Enums\CandidatoStatuses;
use Gecche\Cupparis\App\Breeze\Breeze;
use Illuminate\Support\Arr;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Spatie\Sluggable\HasSlug;
use Spatie\Sluggable\SlugOptions;

/**
 * Breeze (Eloquent) model for iniziative table.
 */
class Iniziativa extends Breeze
{
    use HasSlug;
    use Relations\IniziativaRelations;



    //    use ModelWithUploadsTrait;

    protected $table = 'iniziative';

    //protected $fillable = [];

    public $timestamps = true;
    public $ownerships = true;

    public $appends = [
        'voti_labels',
    ];


    public static $relationsData = [

        'filtri' => [
            self::BELONGS_TO_MANY,
            'related' => FiltroSelezione::class,
            'table' => 'iniziative_filtri_selezioni',
            'foreignPivotKey' => 'iniziativa_id',
            'relatedPivotKey' => 'filtro_id',
        ],

        'corsi' => [
            self::HAS_MANY,
            'related' => Corso::class,
            'foreignKey' => 'iniziativa_id'
        ],
        'candidati' => [
            self::HAS_MANY,
            'related' => Candidato::class,
            'foreignKey' => 'iniziativa_id'
        ],
        'authcandidature' => [
            self::HAS_MANY,
            'related' => Candidato::class,
            'foreignKey' => 'iniziativa_id'
        ],

        'categorie' => [
            self::BELONGS_TO_MANY,
            'related' => CategoriaIniziativa::class,
            'table' => 'iniziative_categorie_iniziative',
            'foreignPivotKey' => 'iniziativa_id',
            'relatedPivotKey' => 'categoria_id'
        ],

        //        'belongsto' => array(self::BELONGS_TO, Iniziativa::class, 'foreignKey' => '<FOREIGNKEYNAME>'),
        //        'belongstomany' => array(self::BELONGS_TO_MANY, Iniziativa::class, 'table' => '<TABLEPIVOTNAME>','pivotKeys' => [],'foreignKey' => '<FOREIGNKEYNAME>','otherKey' => '<OTHERKEYNAME>') ,
        //        'hasmany' => array(self::HAS_MANY, Iniziativa::class, 'table' => '<TABLENAME>','foreignKey' => '<FOREIGNKEYNAME>'),
    ];

    public static $rules = [
        'anno' => 'required',
        'titolo' => 'required',
        'data_apertura' => 'required|date',
        'data_chiusura' => 'required|date',
        'modalita_candidatura' => 'required',
        'attivo' => 'required',

        //        'username' => 'required|between:4,255|unique:users,username',
    ];
    public $columnsForSelectList = ['titolo'];
    //['id','descrizione'];

    public $defaultOrderColumns = ['anno' => 'ASC', 'data_apertura' => 'ASC', 'titolo' => 'ASC',];
    //['cognome' => 'ASC','nome' => 'ASC'];

    public $columnsSearchAutoComplete = ['titolo'];
    //['cognome','denominazione','codicefiscale','partitaiva'];

    public $nItemsAutoComplete = 20;
    public $nItemsForSelectList = 100;
    public $itemNoneForSelectList = false;
    public $fieldsSeparator = ' - ';




    public static function getModalitaCandidaturaOptions()
    {
        return [
            'singola' => "Solo candidatura singola",
            'scuola' => "Solo candidatura tramite scuola",
            'singola_sccuola' => "Candidatura singola e tramite scuola",
        ];
    }

    public function getSlugOptions(): SlugOptions
    {
        return SlugOptions::create()
            ->generateSlugsFrom('titolo')
            ->saveSlugsTo('slug_it');
    }

    public function getRouteKeyName(): string
    {
        return 'slug_it';
    }

    public function getCandidatureData()
    {


        if (!$this->getKey()) {
            return [
                'totale' => 0,
                'totale_stati' => [],
                'totale_stati_regioni' => [],
            ];
        }

        $regioni = Regione::all()->pluck('nome')->all();
        $totaleCandidature = DB::table('candidati')
            ->where('iniziativa_id', $this->getKey())
            ->count();


        $candidatureStati = DB::table('candidati')
            ->selectRaw('COUNT(*) as tot, status')
            ->where('iniziativa_id', $this->getKey())
            ->groupBy('status')
            ->get()
            ->pluck('tot', 'status')
            ->all();

        $candidatureStati = array_merge(
            array_fill_keys(array_keys(CandidatoStatuses::states()), 0),
            $candidatureStati
        );

        $candidatureStati['inviata'] += $candidatureStati['approvata'] + $candidatureStati['rifiutata'];
        $candidatureStati['totale'] = $candidatureStati['inviata'] + $candidatureStati['bozza'];

        $candidatureStatiRegioniRaw = DB::table('candidati')
            ->selectRaw('COUNT(*) as tot, status, regioni.nome as regione')
            ->where('iniziativa_id', $this->getKey())
            ->join('regioni', 'regione_id', '=', 'regioni.id')
            ->groupBy('status', 'regione')
            ->get();

        $candidatureStatiRegioni = CandidatoStatuses::states();
        $candidatureStatiRegioni['totale'] = [];
        foreach ($candidatureStatiRegioni as $key => $item) {
            $candidatureStatiRegioni[$key] = array_fill_keys($regioni, 0);
        }
        $maxStatiRegioni = array_fill_keys(array_keys($candidatureStatiRegioni), 0);
        foreach ($candidatureStatiRegioniRaw as $record) {
            $candidatureStatiRegioni[$record->status][$record->regione] = $record->tot;
            if ($maxStatiRegioni[$record->status] < $record->tot) {
                $maxStatiRegioni[$record->status] = $record->tot;
            }
        }

        foreach ($candidatureStatiRegioni['inviata'] as $regione => $totale) {
            $newTotale = $totale +
                $candidatureStatiRegioni['approvata'][$regione] +
                $candidatureStatiRegioni['rifiutata'][$regione];

            $candidatureStatiRegioni['inviata'][$regione] = $newTotale;
            $candidatureStatiRegioni['totale'][$regione] = $candidatureStatiRegioni['inviata'][$regione] + $candidatureStatiRegioni['bozza'][$regione];
            if ($maxStatiRegioni['inviata'] < $newTotale) {
                $maxStatiRegioni['inviata'] = $newTotale;
            }
            if ($maxStatiRegioni['totale'] < $candidatureStatiRegioni['totale'][$regione]) {
                $maxStatiRegioni['totale'] = $candidatureStatiRegioni['totale'][$regione];
            }
        }


        $fasce = [];
        foreach ($maxStatiRegioni as $status => $max) {

            $fasce[$status] = [["label"  => "Nessuna candidatura", "min" => 0]];
            if ($max == 0) {
                continue;
            }
            if ($max <= 6) {
                foreach (range(1, $max) as $curr) {
                    $fasce[$status] = [(string)$curr => $curr];
                }
                continue;
            }
            foreach (range(1, 4) as $curr) {
                $floor = floor(($max - 1) / 5 * $curr);
                if ($curr == 1) {
                    $fasce[$status][] = ["label" => "Da 1 a " . $floor, "min" => 1];
                }
                $ceil =  min(floor(($max - 1) / 5 * ($curr + 1)), $max - 1);

                if ($floor == $ceil) {
                    $fasce[$status][(string)$floor] = $floor;
                } else {
                    $fasce[$status][] = ["label" =>  "Da " . $floor . ' a ' . $ceil, "min" => $floor];
                }
            }
            $fasce[$status][] = ["label" =>  "Max: " . (string)$max, "min" => $max];
        }


        return [
            'totale' => $totaleCandidature,
            'totale_stati' => $candidatureStati,
            'totale_stati_regioni' => $candidatureStatiRegioni,
            'max_stati_regioni' => $maxStatiRegioni,
            'fasce_stati_regioni' => $fasce,
        ];
    }

    public function getDatiStatisticiAttribute()
    {
        return $this->getCandidatureData();
    }

    public function getVotiLabelsAttribute()
    {
        // Calcola l'anno scolastico corrente (es. 25 per l'anno 25/26)
        // Prima di settembre siamo ancora nell'anno scolastico iniziato l'anno precedente
        $currentYear = intval(date('Y'));
        $month = intval(date('m'));
        if ($month < 9) {
            $currentYear = $currentYear - 1;
        }

        // Usa l'anno corrente, tranne se l'iniziativa ha un anno diverso.
        // anno = anno di INIZIO anno scolastico (es. 2025 per 25/26).
        // Tollera anche che l'admin abbia inserito l'anno di FINE (es. 2026 per 25/26):
        // in quel caso anno == $currentYear+1, va trattato come anno corrente.
        if ($this->anno && Str::length($this->anno) == 4
            && intval($this->anno) != $currentYear
            && intval($this->anno) != $currentYear + 1) {
            $year = substr($this->anno, 2, 2);
        } else {
            $year = substr((string)$currentYear, 2, 2);
        }

        $year = intval($year);

        $year2 = $year - 2;
        $year1 = $year - 1;
        return [
            'voto_anno_2' => "Voto finale " . $year2 . '/' . $year1,
            'voto_anno_1' => "Voto finale " . $year1 . '/' . $year,
            'voto_primo_quadrimestre' => "Voto 1° Quad. " . $year . '/' . ($year + 1),
        ];
    }

    /**
     * @param \Illuminate\Database\Eloquent\Collection<int, \App\Models\Candidato> $candidati
     */
    public function checkPostiDaCandidature($candidati, $exception = false) {

        $tipi = $candidati->countBy(function ($item) {
            return $item->tipo;
        })->all();

        if (!$this->checkPostiStudente(Arr::get($tipi,'studente',0),$exception)) {
            return false;
        }

        if (!$this->checkPostiScuola(array_sum($tipi),$exception)) {
            return false;
        }

        return true;
    }

    public function checkPostiStudente($nCandidati, $exception = false) {
        $maxPosti = $this->posti_onere;
        if (is_null($maxPosti)) {
            return true;
        }
        $postiOccupatiStudenti = Candidato::where('iniziativa_id',$this->getKey())
            ->where('status',CandidatoStatuses::APPROVATA->value)
            ->where('tipo','studente')
            ->count();


        $result = ($postiOccupatiStudenti + $nCandidati <= $maxPosti);
        if (!$result && $exception) {
            throw new \Exception("Numero di posti per studenti ( ". $maxPosti ." ) superato");
        }
        return $result;
    }

    public function checkPostiScuola($nCandidati, $exception = false) {
        $maxPosti = $this->posti;
        $postiOccupati = Candidato::where('iniziativa_id',$this->getKey())
            ->where('status',CandidatoStatuses::APPROVATA->value)
            ->count();
        $result = ($postiOccupati + $nCandidati <= $maxPosti);
        if (!$result && $exception) {
            throw new \Exception("Numero di posti ( ". $maxPosti ." ) superato");
        }
        return $result;
    }
}
