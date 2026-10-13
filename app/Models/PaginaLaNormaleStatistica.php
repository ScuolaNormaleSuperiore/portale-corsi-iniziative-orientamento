<?php

namespace App\Models;

use Gecche\Cupparis\App\Breeze\Breeze;

class PaginaLaNormaleStatistica extends Breeze
{
    protected $table = 'pagina_la_normale_statistiche';

    public $timestamps = true;
    public $ownerships = true;

    public static $relationsData = [
        'pagina' => [self::BELONGS_TO, 'related' => PaginaLaNormale::class, 'foreignKey' => 'pagina_la_normale_id'],
    ];

    public $columnsForSelectList = ['etichetta_it'];
    public $defaultOrderColumns = ['ordine' => 'ASC', 'id' => 'ASC'];

    protected $guarded = ['id'];
}
