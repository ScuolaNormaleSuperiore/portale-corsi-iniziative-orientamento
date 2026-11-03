{{-- Card corso full-width (dettaglio iniziativa). Variabile: $corso (Corso). --}}
@php
    $picture = $corso->picture;
    $pictureAlt = $corso->picture_alt ?? $corso->titolo;

    $dateLabel = null;
    if ($corso->data_inizio) {
        $dateStart = \Carbon\Carbon::createFromFormat('Y-m-d', $corso->data_inizio)->locale('it_IT');
        $dateLabel = 'Dal ' . $dateStart->day . ' ' . $dateStart->monthName . ' ' . $dateStart->year;
        if ($corso->data_fine) {
            $dateEnd = \Carbon\Carbon::createFromFormat('Y-m-d', $corso->data_fine)->locale('it_IT');
            $dateLabel .= ' al ' . $dateEnd->day . ' ' . $dateEnd->monthName . ' ' . $dateEnd->year;
        }
    }

    $locationParts = array_filter([
        $corso->indirizzo,
        $corso->luogo,
        $corso->provincia?->sigla ? '(' . $corso->provincia->sigla . ')' : null,
    ], fn ($part) => filled($part));
    $locationLabel = $locationParts ? implode(', ', $locationParts) : null;

    $allegati = $corso->attachments ?? collect();
    $hasSidebar = $picture || $allegati->isNotEmpty();
@endphp

<article id="corso-{{ $corso->id }}" class="it-card corso-card rounded shadow-sm border">
    <div @class(['corso-card-layout', 'corso-card-layout--with-sidebar' => $hasSidebar])>
        @if ($picture)
            <div class="corso-card-image">
                <img
                    src="{{ $picture }}"
                    alt="{{ $pictureAlt }}"
                    loading="lazy"
                    width="640"
                    height="360"
                >
            </div>
        @endif

        <div class="corso-card-main">
            <h3 class="corso-card-title">{{ $corso->titolo }}</h3>

            @if ($dateLabel || $locationLabel)
                <div class="corso-card-meta">
                    @if ($dateLabel)
                        <span class="chip chip-simple corso-card-chip corso-card-chip--date">
                            <svg class="icon icon-xs" aria-hidden="true">
                                <use href="{{ Theme::url('svg/sprites.svg') }}#it-calendar"></use>
                            </svg>
                            <span class="chip-label">{{ $dateLabel }}</span>
                        </span>
                    @endif
                    @if ($locationLabel)
                        <span class="chip chip-simple corso-card-chip corso-card-chip--location">
                            <svg class="icon icon-xs" aria-hidden="true">
                                <use href="{{ Theme::url('svg/sprites.svg') }}#it-map-marker-circle"></use>
                            </svg>
                            <span class="chip-label">{{ $locationLabel }}</span>
                        </span>
                    @endif
                </div>
            @endif

            @if ($corso->descrizione)
                <div class="corso-card-description prose">
                    {!! $corso->descrizione !!}
                </div>
            @endif
        </div>

        @if ($allegati->isNotEmpty())
            <aside class="corso-card-attachments" aria-label="Documenti e allegati">
                <h4 class="corso-card-attachments-title">Documenti e allegati</h4>
                <ul class="utility-list corso-card-utility-list">
                    @foreach ($allegati as $allegato)
                        <li>
                            <a href="/{{ $allegato->getUrl() }}">
                                {{ $allegato->nome }}
                                <svg class="icon icon-sm" aria-hidden="true">
                                    <use href="{{ Theme::url('svg/sprites.svg') }}#it-download"></use>
                                </svg>
                            </a>
                        </li>
                    @endforeach
                </ul>
            </aside>
        @endif
    </div>
</article>
