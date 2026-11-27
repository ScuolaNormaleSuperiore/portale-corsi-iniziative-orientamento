@extends('layouts.app')
@section('content-body')

    @php
        use App\Services\FormatValues;

        $kicker = $iniziativa->categorie->pluck('nome')->implode(' · ');

        $corsoImmagine = $iniziativa->corsi->first(fn ($c) => (bool) $c->homepage)
            ?? $iniziativa->corsi->first();
        $picture = $corsoImmagine?->picture ?? '/imagecache/orig/0';
        $pictureAlt = $corsoImmagine?->picture_alt ?? $iniziativa->titolo;

        $modalita = $iniziativa->categorie->pluck('nome')->implode(', ');

        $luoghi = $iniziativa->corsi
            ->pluck('luogo')
            ->filter(fn ($luogo) => filled($luogo))
            ->unique()
            ->values();
        $dove = $luoghi->isNotEmpty() ? $luoghi->implode(', ') : 'non specificato';

        $termineCandidature = $iniziativa->data_chiusura
            ? \Carbon\Carbon::parse($iniziativa->data_chiusura)->locale('it_IT')->translatedFormat('j F Y')
            : null;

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
                <div class="iniziativa-facts">
                    <div class="iniziativa-fact">
                        <p class="iniziativa-fact-label">Destinatari</p>
                        <p class="iniziativa-fact-value">{{ $iniziativa->destinatari ?: '—' }}</p>
                    </div>
                    <div class="iniziativa-fact">
                        <p class="iniziativa-fact-label">Modalità</p>
                        <p class="iniziativa-fact-value">{{ $modalita ?: '—' }}</p>
                    </div>
                    <div class="iniziativa-fact">
                        <p class="iniziativa-fact-label">Dove</p>
                        <p class="iniziativa-fact-value">{{ $dove }}</p>
                    </div>
                    <div class="iniziativa-fact">
                        <p class="iniziativa-fact-label">Termine candidature</p>
                        <p class="iniziativa-fact-value">{{ $termineCandidature ?: '—' }}</p>
                    </div>
                </div>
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
    </div>

@stop
