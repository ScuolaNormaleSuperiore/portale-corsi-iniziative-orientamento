<?php

namespace App\Models;

use Gecche\Cupparis\App\Breeze\Breeze;
use Igaster\LaravelTheme\Facades\Theme;
use Illuminate\Support\Arr;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class Impostazioni extends Breeze
{
    public const LOGO_STORAGE_DIR = 'impostazioni';

    public const LOGO_STORAGE_BASENAME = 'portale-logo';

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
                'logo' => null,
                'created_at' => $now,
                'updated_at' => $now,
            ]);
        }
    }

    public static function current(): self
    {
        return static::findOrFail(1);
    }

    public function getLogoUrl(): string
    {
        if (filled($this->logo) && Storage::disk('public')->exists($this->logo)) {
            return $this->getLogoStoragePath();
        }

        return Theme::url('assets/logo_sns.png');
    }

    public function getLogoResource(): array
    {
        if (! filled($this->logo) || ! Storage::disk('public')->exists($this->logo)) {
            return [
                'id' => null,
                'url' => null,
                'mimetype' => null,
                'filename' => null,
            ];
        }

        return [
            'id' => $this->logo,
            // Path relativo: l'admin Vue antepone VITE_APP_TARGET in dev (come per viewmediable).
            'url' => $this->getLogoStoragePath(),
            'mimetype' => Storage::disk('public')->mimeType($this->logo),
            'filename' => basename($this->logo),
        ];
    }

    protected function getLogoStoragePath(): string
    {
        return '/storage/'.$this->logo;
    }

    public function persistLogoFromInput(mixed $logoInput): void
    {
        if (is_string($logoInput)) {
            $resource = json_decode($logoInput, true) ?: [];
        } else {
            $resource = is_array($logoInput) ? $logoInput : [];
        }

        $resourceId = Arr::get($resource, 'id');
        $filename = Arr::get($resource, 'filename');

        if (! $resourceId && ! $filename) {
            $this->deleteStoredLogo();
            $this->logo = null;
            $this->save();

            return;
        }

        if ($resourceId && $resourceId === $this->logo && Storage::disk('public')->exists($resourceId)) {
            return;
        }

        if (! $resourceId || ! Str::startsWith($resourceId, 'temp_logo_')) {
            return;
        }

        $tempPath = storage_temp_path($resourceId);
        if (! File::exists($tempPath)) {
            return;
        }

        $ext = strtolower(pathinfo($resourceId, PATHINFO_EXTENSION));
        if (! in_array($ext, ['png', 'svg'], true)) {
            return;
        }

        $this->deleteStoredLogo();

        $storagePath = self::LOGO_STORAGE_DIR.'/'.self::LOGO_STORAGE_BASENAME.'.'.$ext;
        Storage::disk('public')->makeDirectory(self::LOGO_STORAGE_DIR);
        Storage::disk('public')->put($storagePath, File::get($tempPath));
        File::delete($tempPath);

        $this->logo = $storagePath;
        $this->save();
    }

    protected function deleteStoredLogo(): void
    {
        if (filled($this->logo) && Storage::disk('public')->exists($this->logo)) {
            Storage::disk('public')->delete($this->logo);
        }
    }
}
