@extends('layouts.app')
@section('content-body')

    @php
        use App\Services\FormatValues;

        $kicker = $iniziativa->categorie->pluck('nome')->implode(' · ');

        $corsoImmagine = $iniziativa->corsi->first(fn ($c) => (bool) $c->homepage)
            ?? $iniziativa->corsi->first();
        $picture = $corsoImmagine?->picture ?? '/imagecache/orig/0';
        $pictureAlt = $corsoImmagine?->picture_alt ?? $iniziativa->titolo;

        $candidature = null;
        if ($iniziativa->data_apertura && $iniziativa->data_chiusura) {
            $now = now()->startOfDay();
            $apertura = \Carbon\Carbon::parse($iniziativa->data_apertura)->locale('it_IT')->startOfDay();
            $chiusura = \Carbon\Carbon::parse($iniziativa->data_chiusura)->locale('it_IT')->startOfDay();
            $aperturaLabel = $apertura->translatedFormat('j F Y');
            $chiusuraLabel = $chiusura->translatedFormat('j F Y');

            if ($now->lt($apertura)) {
                $candidature = [
                    'state' => 'coming',
                    'title' => 'Candidature non ancora aperte',
                    'text' => 'Apertura candidature: ' . $aperturaLabel,// . ' · Termine candidature: ' . $chiusuraLabel,
                ];
            } elseif ($now->gt($chiusura)) {
                $candidature = [
                    'state' => 'closed',
                    'title' => 'Candidature concluse',
                    'text' => 'Termine candidature: ' . $chiusuraLabel,
                ];
            } else {
                $candidature = [
                    'state' => 'open',
                    'title' => 'Partecipa a questa iniziativa',
                    'text' => 'Termine candidature: ' . $chiusuraLabel,
                ];
            }
        }
    @endphp

    <div class="container-fluid px-0">
        @include('sns2026.partials.page-banner', [
            'title' => $iniziativa->titolo,
            'kicker' => $kicker ?: null,
            'breadcrumbs' => $breadcrumbs,
        ])

        <div class="container page-content">
            <div class="fact-panel iniziativa-fact-panel">
                @include('sns2026.partials.iniziativa-facts-grid', ['iniziativa' => $iniziativa])
            </div>

            <div class="row g-3 g-lg-4 detail-layout">
                @include('sns2026.partials.iniziativa-detail-toc', ['iniziativa' => $iniziativa])

                <div class="col-12 col-lg-9 iniziativa-detail-main">
                    <article class="prose">
                        <img
                            class="detail-photo"
                            src="{{ $picture }}"
                            alt="{{ $pictureAlt }}"
                            width="800"
                            height="350"
                        >

                        <section id="informazioni-generali" class="iniziativa-informazioni-generali">
                            @if ($candidature)
                                <div class="application-banner">
                                    <h2>{{ $candidature['title'] }}</h2>
                                    <p>{{ $candidature['text'] }}</p>
                                    @if ($candidature['state'] === 'open' && $iniziativa->has_candidature)
                                        <a class="btn btn-primary" href="{{ route('candidatura.new', $iniziativa) }}">
                                            Candidati
                                        </a>
                                    @endif
                                </div>
                            @endif

                            @if ($iniziativa->descrizione)
                                <div class="iniziativa-description">
                                    {!! FormatValues::cleanRichText($iniziativa->descrizione) !!}
                                </div>
                            @endif
                        </section>
                    </article>

                    @if ($iniziativa->corsi->isNotEmpty())
                        <div id="iniziativa-corsi" class="row g-3 g-lg-4 iniziativa-corsi-list">
                            @foreach ($iniziativa->corsi as $corso)
                                @include('sns2026.partials.corso-card', [
                                    'corso' => $corso,
                                    'iniziativa' => $iniziativa,
                                ])
                            @endforeach
                        </div>
                    @endif
                </div>
            </div>

        </div>

        @if ($iniziativeCorrelate->isNotEmpty())
            <div class="iniziative-correlate-band">
                <div class="container page-content">
                    <section class="iniziative-correlate-section" aria-labelledby="iniziative-correlate-heading">
                        <h2 id="iniziative-correlate-heading" class="iniziative-correlate-title">Attività correlate</h2>
                        <div class="row g-3 g-lg-4 activity-grid iniziative-correlate-grid">
                            @foreach ($iniziativeCorrelate as $correlata)
                                @include('sns2026.partials.iniziativa-card', ['iniziativa' => $correlata])
                            @endforeach
                        </div>
                    </section>
                </div>
            </div>
        @endif
    </div>

@stop
