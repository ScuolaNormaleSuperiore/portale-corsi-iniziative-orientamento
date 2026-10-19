@extends('layouts.app')
@section('content-body')

    @php
        use App\Enums\EventoTipo;

        $sezioni = $evento->sezioni ?? collect();
        $allegati = $evento->attachments ?? collect();
        $hasSidebar = $sezioni->count() + $allegati->count() > 0;

        $tipo = $evento->tipo ?? EventoTipo::IN_PRESENZA;
        $tipoValue = $tipo instanceof EventoTipo ? $tipo->value : (string) $tipo;
        $tipoLabel = $tipo instanceof EventoTipo
            ? __('enums.statuses.evento_tipo.' . $tipo->value)
            : __('enums.statuses.evento_tipo.' . $tipoValue);

        $picture = $evento->fotos->first()?->getUrl();
        $pictureAlt = $evento->picture_alt ?? $evento->titolo_it;

        $dateLabel = null;
        if ($evento->data) {
            $dateStart = \Carbon\Carbon::createFromFormat('Y-m-d', $evento->data)->locale('it_IT');
            if ($evento->data_fine) {
                $dateEnd = \Carbon\Carbon::createFromFormat('Y-m-d', $evento->data_fine)->locale('it_IT');
                $dateLabel = 'Dal ' . $dateStart->day . ' ' . $dateStart->monthName . ' ' . $dateStart->year
                    . ' al ' . $dateEnd->day . ' ' . $dateEnd->monthName . ' ' . $dateEnd->year;
            } else {
                $dateLabel = $dateStart->day . ' ' . $dateStart->monthName . ' ' . $dateStart->year;
            }
            if ($evento->orario) {
                $dateLabel .= ' · ' . $evento->orario;
            }
        }
    @endphp

    <div class="container-fluid px-0">
        @include('sns2026.partials.page-banner', [
            'title' => $evento->titolo_it,
            'kicker' => $tipoLabel,
            'breadcrumbs' => $breadcrumbs,
        ])

        <div class="container page-content">
            <div class="row g-3 g-lg-4 detail-layout">
                @if ($hasSidebar)
                    @include('sns2026.partials.event-detail-toc', [
                        'sezioni' => $sezioni,
                        'allegati' => $allegati,
                    ])
                @endif

                <article @class(['prose', 'col-12', 'col-lg-9' => $hasSidebar])>
                    @if ($picture)
                        <img
                            class="detail-photo"
                            src="{{ $picture }}"
                            alt="{{ $pictureAlt }}"
                            width="800"
                            height="350"
                        >
                    @endif

                    @if ($dateLabel || $evento->luogo || $evento->link || $tipoValue !== EventoTipo::IN_PRESENZA->value)
                        <div class="fact-panel">
                            @if ($dateLabel)
                                <p>
                                    <svg class="icon" aria-hidden="true">
                                        <use href="{{ Theme::url('svg/sprites.svg') }}#it-calendar"></use>
                                    </svg>
                                    <span>{{ $dateLabel }}</span>
                                </p>
                            @endif
                            @if ($tipoValue === EventoTipo::IN_PRESENZA->value && $evento->luogo)
                                <p>
                                    <svg class="icon" aria-hidden="true">
                                        <use href="{{ Theme::url('svg/sprites.svg') }}#it-pin"></use>
                                    </svg>
                                    <span>{{ $evento->luogo }}</span>
                                </p>
                            @elseif ($tipoValue === EventoTipo::ONLINE->value)
                                <p>
                                    <svg class="icon" aria-hidden="true">
                                        <use href="{{ Theme::url('svg/sprites.svg') }}#it-video"></use>
                                    </svg>
                                    @if ($evento->link)
                                        <a href="{{ $evento->link }}">{{ $evento->link }}</a>
                                    @else
                                        <span>{{ $tipoLabel }}</span>
                                    @endif
                                </p>
                            @elseif ($tipoValue === EventoTipo::IBRIDO->value)
                                @if ($evento->luogo)
                                    <p>
                                        <svg class="icon" aria-hidden="true">
                                            <use href="{{ Theme::url('svg/sprites.svg') }}#it-pin"></use>
                                        </svg>
                                        <span>{{ $evento->luogo }}</span>
                                    </p>
                                @endif
                                @if ($evento->link)
                                    <p>
                                        <svg class="icon" aria-hidden="true">
                                            <use href="{{ Theme::url('svg/sprites.svg') }}#it-video"></use>
                                        </svg>
                                        <a href="{{ $evento->link }}">{{ $evento->link }}</a>
                                    </p>
                                @endif
                            @endif
                        </div>
                    @endif

                    @if ($evento->sottotitolo_it)
                        <p class="lead">{{ $evento->sottotitolo_it }}</p>
                    @endif

                    @foreach ($sezioni as $section)
                        <section id="{{ $loop->first ? 'programma' : 'sezione-' . $loop->index }}">
                            @if ($section->nome_it)
                                <h2>{{ $section->nome_it }}</h2>
                            @endif
                            {!! $section->contenuto_it !!}
                        </section>
                    @endforeach

                    @if ($allegati->count() > 0)
                        <section id="allegati">
                            <h2>Documenti e allegati</h2>
                            <ul class="utility-list">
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
                        </section>
                    @endif
                </article>
            </div>
        </div>
    </div>

@stop
