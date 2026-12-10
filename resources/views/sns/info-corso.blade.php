@extends('layouts.app')
@section('content-body')

    @php
        use App\Services\FormatValues;

        $kicker = $iniziativa?->categorie?->pluck('nome')->implode(' · ');
        $picture = $corso->picture ?? '/imagecache/orig/0';
        $pictureAlt = $corso->picture_alt ?? $corso->titolo;

        $dateText = null;
        if ($corso->data_inizio) {
            $dateStart = \Carbon\Carbon::parse($corso->data_inizio)->locale('it_IT');
            $dateText = 'Dal ' . $dateStart->translatedFormat('j F Y');
            if ($corso->data_fine) {
                $dateEnd = \Carbon\Carbon::parse($corso->data_fine)->locale('it_IT');
                $dateText .= ' al ' . $dateEnd->translatedFormat('j F Y');
            }
        }

        $locationParts = array_filter([
            $corso->indirizzo,
            $corso->luogo,
            $corso->provincia?->sigla ? '(' . $corso->provincia->sigla . ')' : null,
        ], fn ($part) => filled($part));
        $locationText = $locationParts ? implode(', ', $locationParts) : null;

        $hasAllegati = ($navleft['allegati'] ?? collect())->isNotEmpty();
        $mainColClass = $hasAllegati ? 'col-12 col-lg-9' : 'col-12';
    @endphp

    <div class="container-fluid px-0">
        @include('sns2026.partials.page-banner', [
            'title' => $corso->titolo,
            'kicker' => $kicker ?: null,
            'breadcrumbs' => $breadcrumbs,
        ])

        <div class="container page-content">
            <div class="row g-3 g-lg-4 detail-layout">
                @include('sns2026.partials.corso-detail-toc', ['corso' => $corso, 'navleft' => $navleft])

                <div class="{{ $mainColClass }} corso-detail-main">
                    <article class="prose">
                        <img
                            class="detail-photo"
                            src="{{ $picture }}"
                            alt="{{ $pictureAlt }}"
                            width="800"
                            height="350"
                        >

                        <section id="informazioni-corso" class="corso-informazioni-generali">
                            @if ($dateText || $locationText)
                                <div class="corso-detail-meta">
                                    @if ($dateText)
                                        <div class="corso-detail-meta-item corso-detail-meta-item--date">
                                            <svg class="icon" aria-hidden="true">
                                                <use href="{{ Theme::url('svg/sprites.svg') }}#it-calendar"></use>
                                            </svg>
                                            <span>{{ $dateText }}</span>
                                        </div>
                                    @endif
                                    @if ($locationText)
                                        <div class="corso-detail-meta-item corso-detail-meta-item--location">
                                            <svg class="icon" aria-hidden="true">
                                                <use href="{{ Theme::url('svg/sprites.svg') }}#it-map-marker-circle"></use>
                                            </svg>
                                            <span>{{ $locationText }}</span>
                                        </div>
                                    @endif
                                </div>
                            @endif

                            @if ($corso->descrizione)
                                <div class="corso-description">
                                    {!! FormatValues::cleanRichText($corso->descrizione) !!}
                                </div>
                            @endif
                        </section>
                    </article>
                </div>
            </div>

            @if ($iniziativa)
                <div class="fact-panel iniziativa-fact-panel corso-iniziativa-fact-panel">
                    <div class="corso-iniziativa-context">
                        <p class="corso-iniziativa-context-text mb-0">
                            Questo corso fa parte dell'attività:
                            <a href="{{ route('dettaglio-iniziativa', $iniziativa) }}">{{ $iniziativa->titolo }}</a>
                        </p>
                        <a class="btn btn-outline-primary btn-sm corso-iniziativa-context-btn" href="{{ route('dettaglio-iniziativa', $iniziativa) }}">
                            Torna all'attività
                        </a>
                    </div>
                    @include('sns2026.partials.iniziativa-facts-grid', ['iniziativa' => $iniziativa])
                </div>
            @endif
        </div>
    </div>
@stop