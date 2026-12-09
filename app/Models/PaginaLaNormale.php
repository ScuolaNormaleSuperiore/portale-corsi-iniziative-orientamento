<?php

namespace App\Models;

use Gecche\Cupparis\App\Breeze\Breeze;
use Illuminate\Support\Facades\DB;

class PaginaLaNormale extends Breeze
{
    use Relations\PaginaLaNormaleRelations;

    protected $table = 'pagina_la_normale';

    public $timestamps = true;
    public $ownerships = true;

    public $appends = [];

    protected $guarded = [
        'id',
    ];

    public static $relationsData = [
        'statistiche' => [
            self::HAS_MANY,
            'related' => PaginaLaNormaleStatistica::class,
            'foreignKey' => 'pagina_la_normale_id',
        ],
        'aree' => [
            self::HAS_MANY,
            'related' => PaginaLaNormaleArea::class,
            'foreignKey' => 'pagina_la_normale_id',
        ],
        'sezioni' => [
            self::HAS_MANY,
            'related' => PaginaLaNormaleSezione::class,
            'foreignKey' => 'pagina_la_normale_id',
        ],
        'fotos' => [self::MORPH_MANY, 'related' => Foto::class, 'name' => 'mediable'],
    ];

    public static $rules = [];

    public $columnsForSelectList = ['titolo_it'];
    public $defaultOrderColumns = ['id' => 'ASC'];
    public $columnsSearchAutoComplete = ['titolo_it'];
    public $nItemsAutoComplete = 20;
    public $nItemsForSelectList = 100;
    public $itemNoneForSelectList = false;
    public $fieldsSeparator = ' - ';

    protected static function booting()
    {
        parent::booting();

        if (! DB::table('pagina_la_normale')->where('id', 1)->exists()) {
            $now = now()->toDateTimeString();
            DB::table('pagina_la_normale')->insert([
                'id' => 1,
                'created_at' => $now,
                'updated_at' => $now,
            ]);
        }
    }

    public function getFotoUrl(string $ruolo): ?string
    {
        $foto = $this->fotos->firstWhere('nome', $ruolo);
//        $foto = $this->fotos->first();

        return $foto?->getUrl('orig');
    }

    public function getFotoAlt(string $ruolo, ?string $fallback = ''): string
    {
        $foto = $this->fotos->firstWhere('nome', $ruolo);
//        $foto = $this->fotos->first();

        return $foto?->nome ?: ($fallback ?? '');
    }
}
