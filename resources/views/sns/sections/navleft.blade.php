@php
    $sezioni = \Illuminate\Support\Arr::get($navleft, 'sezioni', []);
    $allegati = \Illuminate\Support\Arr::get($navleft, 'allegati', []);
    $navTitle = $navTitle ?? ((count($allegati) + count($sezioni) > 0) ? 'Contenuto' : '');
@endphp

@if (count($sezioni) > 0 || count($allegati) > 0)
    <aside class="toc">
        @if (count($sezioni) > 0)
            @if ($navTitle)
                <p>{{ $navTitle }}</p>
            @endif
            @foreach ($sezioni as $sezione)
                @if ($sezione->nome_it)
                    <a href="#sezione_{{ $loop->index }}">{{ $sezione->nome_it }}</a>
                @endif
            @endforeach
        @endif

        @if (count($allegati) > 0)
            <p @class(['toc-section-title' => true, 'toc-section-title--spaced' => count($sezioni) > 0])>
                Allegati
            </p>
            @foreach ($allegati as $allegato)
                <a class="toc-link-download" href="/{{ $allegato->getUrl() }}">
                    <svg class="icon icon-sm" aria-hidden="true">
                        <use href="{{ Theme::url('svg/sprites.svg') }}#it-download"></use>
                    </svg>
                    <span>{{ $allegato->nome }}</span>
                </a>
            @endforeach
        @endif
    </aside>
@endif
