@php
    $headerNav2026 = $headerNav2026 ?? [
        ['path' => '/', 'title' => 'Home', 'key' => 'home'],
        ['path' => '/archivio-iniziative', 'title' => 'Attività', 'key' => 'orientamento'],
        ['path' => '/archivio-eventi', 'title' => 'Eventi', 'key' => 'eventi'],
        ['path' => '/archivio-video', 'title' => 'Video', 'key' => 'video'],
        ['path' => '/la-normale', 'title' => 'La Normale', 'key' => 'normale'],
        ['path' => '/chat', 'title' => 'Parla con noi', 'key' => 'chat', 'services' => true],
        ['path' => '/sportello-studenti', 'title' => 'Sportello da studente a studente', 'key' => 'sportello-studenti'],
    ];

    $navActiveKey = $headerActive ?? null;
    if (! is_string($navActiveKey) || ! collect($headerNav2026)->contains('key', $navActiveKey)) {
        $uri = request()->getRequestUri();
        if ($uri === '/' || \Illuminate\Support\Str::startsWith($uri, '/?')) {
            $navActiveKey = 'home';
        } elseif (\Illuminate\Support\Str::startsWith($uri, ['/orientamento', '/pagina-orientamento', '/archivio-iniziative', '/iniziativa/', '/info-corso'])) {
            $navActiveKey = 'orientamento';
        } elseif (\Illuminate\Support\Str::startsWith($uri, ['/archivio-eventi', '/dettaglio-evento'])) {
            $navActiveKey = 'eventi';
        } elseif (\Illuminate\Support\Str::startsWith($uri, ['/archivio-video', '/dettaglio-video'])) {
            $navActiveKey = 'video';
        } elseif (\Illuminate\Support\Str::startsWith($uri, ['/sportello-studenti'])) {
            $navActiveKey = 'sportello-studenti';
        } elseif (\Illuminate\Support\Str::startsWith($uri, ['/chat'])) {
            $navActiveKey = 'chat';
        } elseif (\Illuminate\Support\Str::startsWith($uri, ['/la-normale'])) {
            $navActiveKey = 'la-normale';
        }
    }
@endphp

<ul class="navbar-nav sns-header-nav">
    @foreach ($headerNav2026 as $item)
        @php
            $isActive = ($item['active'] ?? false) || (($item['key'] ?? null) === $navActiveKey);
        @endphp
        <li @class(['nav-item', 'sns-nav-services' => ! empty($item['services'])])>
            <a
                @class(['nav-link', 'active' => $isActive])
                href="{{ $item['path'] }}"
                @if ($isActive) aria-current="page" @endif
                @if (! empty($item['external'])) target="_blank" rel="noopener noreferrer" @endif
            >
                <span>{{ $item['title'] }}</span>
            </a>
        </li>
    @endforeach
</ul>
