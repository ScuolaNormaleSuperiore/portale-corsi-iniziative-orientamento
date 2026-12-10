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

    /**
     * Social mostrati in header e footer: colonna con l'URL => nome e icona.
     * L'ordine qui è l'ordine di visualizzazione.
     */
    public const SOCIALS = [
        'social_instagram_url' => [
            'nome' => 'Instagram',
            'icona' => 'it-instagram',
            'svg' => null,
        ],
        'social_bluesky_url' => [
            'nome' => 'Bluesky',
            'icona' => null,
            'svg' => [
                'fill' => 'none',
                'viewBox' => '0 0 64 57',
                'path' => 'M13.873 3.805C21.21 9.332 29.103 20.537 32 26.55v15.882c0-.338-.13.044-.41.867-1.512 4.456-7.418 21.847-20.923 7.944-7.111-7.32-3.819-14.64 9.125-16.85-7.405 1.264-15.73-.825-18.014-9.015C1.12 23.022 0 8.51 0 6.55 0-3.268 8.579-.182 13.873 3.805ZM50.127 3.805C42.79 9.332 34.897 20.537 32 26.55v15.882c0-.338.13.044.41.867 1.512 4.456 7.418 21.847 20.923 7.944 7.111-7.32 3.819-14.64-9.125-16.85 7.405 1.264 15.73-.825 18.014-9.015C62.88 23.022 64 8.51 64 6.55c0-9.818-8.578-6.732-13.873-2.745Z',
            ],
        ],
        'social_linkedin_url' => [
            'nome' => 'LinkedIn',
            'icona' => 'it-linkedin',
            'svg' => null,
        ],
        'social_facebook_url' => [
            'nome' => 'Facebook',
            'icona' => 'it-facebook',
            'svg' => null,
        ],
        'social_youtube_url' => [
            'nome' => 'Youtube',
            'icona' => 'it-youtube',
            'svg' => null,
        ],
    ];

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
        'social_attivi' => 'boolean',
        'hero_overlay_opacity' => 'integer',
        'hero_la_normale_overlay_opacity' => 'integer',
    ];

    public static $relationsData = [];

    public static $rules = [
        'social_instagram_url' => 'nullable|url|max:500',
        'social_bluesky_url' => 'nullable|url|max:500',
        'social_linkedin_url' => 'nullable|url|max:500',
        'social_facebook_url' => 'nullable|url|max:500',
        'social_youtube_url' => 'nullable|url|max:500',
    ];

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
                'social_attivi' => 1,
                'social_instagram_url' => 'https://www.instagram.com/scuolanormale',
                'social_bluesky_url' => 'https://bsky.app/profile/sns.it',
                'social_linkedin_url' => 'https://www.linkedin.com/school/scuola-normale-superiore/',
                'social_facebook_url' => 'https://www.facebook.com/scuolanormale',
                'social_youtube_url' => 'https://www.youtube.com/user/ScuolaNormale',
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

    /**
     * Social da mostrare: vuoto se il blocco è disattivato, altrimenti solo quelli con URL compilato.
     *
     * @return array<int, array{nome: string, icona: ?string, svg: ?array, link: string}>
     */
    public function getSocialLinks(): array
    {
        if (! $this->social_attivi) {
            return [];
        }

        $links = [];
        foreach (self::SOCIALS as $column => $social) {
            $url = trim((string) $this->{$column});
            if ($url !== '') {
                $links[] = $social + ['link' => $url];
            }
        }

        return $links;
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
