@php
    use App\Enums\EventoTipo;

    $url = '/dettaglio-evento/' . $evento->id;
    $tipo = $evento->tipo ?? EventoTipo::IN_PRESENZA;
    $tipoValue = $tipo instanceof EventoTipo ? $tipo->value : (string) $tipo;
    $date = $evento->data
        ? \Carbon\Carbon::createFromFormat('Y-m-d', $evento->data)->locale('it_IT')
        : null;
    $dateLabel = null;

    if ($date) {
        $dateLabel = $date->day . ' ' . $date->monthName . ' ' . $date->year;
        if ($evento->orario) {
            $dateLabel .= ' · ' . $evento->orario;
        }
    }
@endphp

<li>
    <article class="it-card rounded border home-event-card">
        @if ($date)
            <time class="home-event-date" datetime="{{ $date->toDateString() }}">
                <strong>{{ $date->format('d') }}</strong>
                <span>{{ mb_strtoupper($date->translatedFormat('M')) }} {{ $date->year }}</span>
            </time>
        @endif
        <div class="home-event-content">
            <div class="event-heading">
                <h3 class="it-card-title">
                    <a href="{{ $url }}">{{ $evento->titolo_it }}</a>
                </h3>
            </div>
            <ul class="event-details">
                @if ($dateLabel)
                    <li>
                        <svg class="icon" aria-hidden="true">
                            <use href="{{ Theme::url('svg/sprites.svg') }}#it-clock"></use>
                        </svg>
                        <span>{{ $dateLabel }}</span>
                    </li>
                @endif
                @if ($tipoValue === EventoTipo::IN_PRESENZA->value && $evento->luogo)
                    <li>
                        <svg class="icon" aria-hidden="true">
                            <use href="{{ Theme::url('svg/sprites.svg') }}#it-pin"></use>
                        </svg>
                        <span>{{ $evento->luogo }}</span>
                    </li>
                @elseif ($tipoValue === EventoTipo::ONLINE->value)
                    <li>
                        <svg class="icon" aria-hidden="true">
                            <use href="{{ Theme::url('svg/sprites.svg') }}#it-video"></use>
                        </svg>
                        <span>{{ $evento->link ?: __('enums.statuses.evento_tipo.online') }}</span>
                    </li>
                @elseif ($tipoValue === EventoTipo::IBRIDO->value)
                    @if ($evento->luogo)
                        <li>
                            <svg class="icon" aria-hidden="true">
                                <use href="{{ Theme::url('svg/sprites.svg') }}#it-pin"></use>
                            </svg>
                            <span>{{ $evento->luogo }}</span>
                        </li>
                    @endif
                    @if ($evento->link)
                        <li>
                            <svg class="icon" aria-hidden="true">
                                <use href="{{ Theme::url('svg/sprites.svg') }}#it-video"></use>
                            </svg>
                            <span>{{ $evento->link }}</span>
                        </li>
                    @endif
                @endif
            </ul>
        </div>
        <div class="home-event-action">
            <a class="text-link" href="{{ $url }}">
                Programma
                <svg class="icon" aria-hidden="true">
                    <use href="{{ Theme::url('svg/sprites.svg') }}#it-arrow-right"></use>
                </svg>
            </a>
        </div>
    </article>
</li>
