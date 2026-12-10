<?php

namespace App\Models;

use Gecche\Cupparis\App\Breeze\Breeze;

class PaginaLaNormaleSezione extends Breeze
{
    public const LAYOUT_TEXT_IMAGE = 'text_image';
    public const LAYOUT_IMAGE_TEXT = 'image_text';

    protected $table = 'pagina_la_normale_sezioni';

    public $timestamps = true;
    public $ownerships = true;

    public static $relationsData = [
        'pagina' => [self::BELONGS_TO, 'related' => PaginaLaNormale::class, 'foreignKey' => 'pagina_la_normale_id'],
    ];

    public $columnsForSelectList = ['titolo_it'];
    public $defaultOrderColumns = ['ordine' => 'ASC', 'id' => 'ASC'];

    protected $guarded = ['id'];

    public function isImageFirst(): bool
    {
        return $this->layout === self::LAYOUT_IMAGE_TEXT;
    }
}
