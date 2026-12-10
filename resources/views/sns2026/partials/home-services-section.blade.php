{{-- Sezione servizi homepage sotto la Hero (layout_2026_10_07). --}}
@php
    $tutorLabel = $tutorAttivi === 1
        ? '1 tutor attivo'
        : $tutorAttivi . ' tutor attivi';
@endphp

<section class="section" id="servizi">
    <div class="container">
        <div class="section-head">
            <div>
                <span class="eyebrow">Per saperne di più</span>
                <h2>Parla con noi, orientati con chi ci è già</h2>
                <p>Due servizi dedicati per studentesse e studenti: supporto informativo e confronto diretto con studenti tutor della Normale.</p>
            </div>
        </div>
        <div class="row g-4">
            @include('sns2026.partials.home-service-card', [
                'title' => 'Parla con noi',
                'text' => 'Chiedi al nostro chatbot o contatta direttamente gli operatori del servizio orientamento.',
                'url' => '/chat',
                'linkLabel' => 'Contatta il servizio',
                'image' => Theme::url('/assets/img1.png'),
                'metaIcon' => 'clock',
                'metaItems' => array_merge(['Operatori attivi: '], $orariOperatoriLabels),
            ])
            @include('sns2026.partials.home-service-card', [
                'title' => 'Sportello da studente a studente',
                'text' => 'Incontra online studenti e studentesse tutor della Normale: racconti diretti, domande senza filtri.',
                'url' => '/sportello-studenti',
                'linkLabel' => 'Incontra i tutor',
                'image' => Theme::url('/assets/img2.png'),
                'metaIcon' => 'user',
                'metaItems' => [$tutorLabel],
            ])
        </div>
    </div>
</section>
