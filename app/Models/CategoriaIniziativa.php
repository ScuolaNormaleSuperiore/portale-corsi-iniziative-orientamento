<?php

namespace App\Models;

use Gecche\Cupparis\App\Breeze\Breeze;

/**
 * Breeze (Eloquent) model for categorie_iniziative table.
 */
class CategoriaIniziativa extends Breeze
{

    protected $table = 'categorie_iniziative';

    protected $guarded = ['id'];
    //protected $fillable = [];

    public $timestamps = true;
    public $ownerships = true;

    public $appends = [

    ];


    public static $relationsData = [


//        'belongsto' => [self::BELONGS_TO, 'related' => CategoriaIniziativa::class, 'foreignKey' => '<FOREIGNKEYNAME>'],
//        'belongstomany' => [self::BELONGS_TO_MANY, 'related' => CategoriaIniziativa::class, 'table' => '<TABLEPIVOTNAME>','pivotKeys' => [],'foreignKey' => '<FOREIGNKEYNAME>','otherKey' => '<OTHERKEYNAME>')],
//        'hasmany' => [self::HAS_MANY, 'related' => CategoriaIniziativa::class, 'table' => '<TABLENAME>','foreignKey' => '<FOREIGNKEYNAME>'],
    ];

    public static $rules = [
//        'username' => 'required|between:4,255|unique:users,username',
    ];

    public $columnsForSelectList = [
        0 => 'nome',
    ];
    //['id','descrizione'];

    public $defaultOrderColumns = [
        'nome' => 'ASC',
    ];
    //['cognome' => 'ASC','nome' => 'ASC'];

    public $columnsSearchAutoComplete = [
        0 => 'nome',
    ];
    //['cognome','denominazione','codicefiscale','partitaiva'];

    public $nItemsAutoComplete = 20;
    public $nItemsForSelectList = 100;
    public $itemNoneForSelectList = false;
    public $fieldsSeparator = ' - ';


}
