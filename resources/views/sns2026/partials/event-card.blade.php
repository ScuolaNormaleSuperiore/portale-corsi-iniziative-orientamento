@php
    use App\Enums\EventoTipo;

    $url = '/dettaglio-evento/' . $evento->id;
    $tipo = $evento->tipo ?? EventoTipo::IN_PRESENZA;
    $tipoValue = $tipo instanceof EventoTipo ? $tipo->value : (string) $tipo;
    $tipoLabel = $tipo instanceof EventoTipo
        ? __('enums.statuses.evento_tipo.' . $tipo->value)
        : __('enums.statuses.evento_tipo.' . $tipoValue);
    $date = $evento->data
        ? \Carbon\Carbon::createFromFormat('Y-m-d', $evento->data)->locale('it_IT')
        : null;
    $dateLabel = null;
    $picture = $evento->fotos->first()?->getUrl() ?? '/imagecache/orig/0';
    $pictureAlt = $evento->picture_alt ?? $evento->titolo_it;

    if ($date) {
        $dateLabel = $date->day . ' ' . $date->monthName . ' ' . $date->year;
        if ($evento->orario) {
            $dateLabel .= ' · ' . $evento->orario;
        }
    }
@endphp

<li class="col-12 col-md-6 col-xl-4">
    <article class="it-card it-card-image it-card-height-full rounded shadow-sm border event-card">
        <div class="event-heading">
            <h3 class="it-card-title">
                <a href="{{ $url }}">{{ $evento->titolo_it }}</a>
            </h3>
            <!--<div class="chip chip-simple event-kind">
                <span class="chip-label">{{ $tipoLabel }}</span>
            </div>-->
        </div>
        <div class="it-card-image-wrapper">
            <div class="ratio ratio-16x9">
                <figure class="figure img-full">
                    <img
                        src="{{ $picture }}"
                        alt="{{ $pictureAlt }}"
                        loading="lazy"
                        width="640"
                        height="360"
                    >
                </figure>
            </div>
            @if ($date)
                <time class="event-date" datetime="{{ $date->toDateString() }}">
                    <strong>{{ $date->format('d') }}</strong>
                    <span>{{ mb_strtoupper($date->translatedFormat('M')) }} {{ $date->year }}</span>
                </time>
            @endif
        </div>
        <div class="it-card-body">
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
                        <span>{{ $evento->link ?: $tipoLabel }}</span>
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
        <footer class="it-card-footer">
            <a class="read-more text-link" href="{{ $url }}">
                <span>Scopri il programma<span class="visually-hidden">: {{ $evento->titolo_it }}</span></span>
                <svg class="icon" aria-hidden="true">
                    <use href="{{ Theme::url('svg/sprites.svg') }}#it-arrow-right"></use>
                </svg>
            </a>
        </footer>
    </article>
</li>
