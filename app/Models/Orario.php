<?php

namespace App\Models;

use Gecche\Cupparis\App\Breeze\Breeze;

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


}
