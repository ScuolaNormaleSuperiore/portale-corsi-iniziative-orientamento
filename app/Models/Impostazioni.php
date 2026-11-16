<?php

namespace App\Models;

use Gecche\Cupparis\App\Breeze\Breeze;
use Illuminate\Support\Facades\DB;

class Impostazioni extends Breeze
{
    protected $table = 'impostazioni';

    public $timestamps = true;
    public $ownerships = true;

    public $appends = [];

    protected $guarded = [
        'id',
    ];

    protected $casts = [
        'news_attive' => 'boolean',
        'eventi_attivi' => 'boolean',
        'fascia_partner_attiva' => 'boolean',
        'hero_overlay_opacity' => 'integer',
        'hero_la_normale_overlay_opacity' => 'integer',
    ];

    public static $relationsData = [];

    public static $rules = [];

    public $columnsForSelectList = ['id'];
    public $defaultOrderColumns = ['id' => 'ASC'];
    public $columnsSearchAutoComplete = [];
    public $nItemsAutoComplete = 20;
    public $nItemsForSelectList = 100;
    public $itemNoneForSelectList = false;
    public $fieldsSeparator = ' - ';

    protected static function booting()
    {
        parent::booting();

        if (! DB::table('impostazioni')->where('id', 1)->exists()) {
            $now = now()->toDateTimeString();
            DB::table('impostazioni')->insert([
                'id' => 1,
                'news_attive' => 1,
                'eventi_attivi' => 1,
                'hero_overlay_opacity' => 45,
                'hero_la_normale_overlay_opacity' => 68,
                'brand_titolo' => null,
                'brand_tagline' => null,
                'fascia_partner_attiva' => 1,
                'media_policy_url' => null,
                'created_at' => $now,
                'updated_at' => $now,
            ]);
        }
    }

    public static function current(): self
    {
        return static::findOrFail(1);
    }
}
