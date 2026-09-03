<?php

namespace App\Models;

use App\Enums\OrariTipologie;
use Carbon\Carbon;
use Gecche\Cupparis\App\Breeze\Breeze;
use Illuminate\Support\Arr;

/**
 * Breeze (Eloquent) model for orari table.
 */
class Orario extends Breeze
{

    protected $table = 'orari';

    protected $guarded = ['id'];
    //protected $fillable = [];

    public $timestamps = true;
    public $ownerships = true;

    public $appends = [

    ];


    public static $relationsData = [


//        'belongsto' => [self::BELONGS_TO, 'related' => Orario::class, 'foreignKey' => '<FOREIGNKEYNAME>'],
//        'belongstomany' => [self::BELONGS_TO_MANY, 'related' => Orario::class, 'table' => '<TABLEPIVOTNAME>','pivotKeys' => [],'foreignKey' => '<FOREIGNKEYNAME>','otherKey' => '<OTHERKEYNAME>')],
//        'hasmany' => [self::HAS_MANY, 'related' => Orario::class, 'table' => '<TABLENAME>','foreignKey' => '<FOREIGNKEYNAME>'],
    ];

    public static $rules = [
//        'username' => 'required|between:4,255|unique:users,username',
    ];

    public $columnsForSelectList = [
        0 => 'id',
    ];
    //['id','descrizione'];

    public $defaultOrderColumns = [
        'id' => 'ASC',
    ];
    //['cognome' => 'ASC','nome' => 'ASC'];

    public $columnsSearchAutoComplete = [
        0 => 'id',
    ];
    //['cognome','denominazione','codicefiscale','partitaiva'];

    public $nItemsAutoComplete = 20;
    public $nItemsForSelectList = 100;
    public $itemNoneForSelectList = false;
    public $fieldsSeparator = ' - ';

    public static function getOrariGiorno(Carbon $date = null, $tipo = 'operatori') {
        if (is_null($date)) {
            $date = now();
        }

        $dayOfWeek = $date->dayOfWeekIso - 1;


        $orariDayIsoMapped = Arr::get(array_keys(OrariTipologie::getGiorniOptions()),$dayOfWeek);

        $orarioObject = static::where('tipo',$tipo)->where('giorno',$orariDayIsoMapped)->first();

        $orari = [];
        if (!$orarioObject) {
            return $orari;
        }

        $interval1 = $orarioObject->getOrarioInterval(1);
        if (count($interval1) > 0) {
            $orari[] = $interval1;
        }
        $interval2 = $orarioObject->getOrarioInterval(2);
        if (count($interval2) > 0) {
            $orari[] = $interval2;
        }

        // $orari[] = $dayOfWeek;
        // $orari[] = $orarioObject->toArray();
        return $orari;



    }


    public function getOrarioInterval($n = 1) {
        if (!in_array($n,[1,2])) {
            throw new \Exception("Orario giornaliero inesistente");
        }

        $field1 = 'orario'.$n.'_inizio';
        $field2 = 'orario'.$n.'_fine';
        if (!$this->$field1 || !$this->$field2 || $this->$field1 >= $this->$field2) {
            return [];
        }

        return [$this->$field1,$this->$field2];


    }

    public static function isActive(Carbon $date = null, $tipo = 'operatori') {
        if (is_null($date)) {
            $date = now();
        }

        $time = $date->format('H:i');
        foreach (static::getOrariGiorno($date, $tipo) as $interval) {
            [$inizio, $fine] = $interval;
            if ($time >= $inizio && $time <= $fine) {
                return true;
            }
        }

        return false;
    }


}
