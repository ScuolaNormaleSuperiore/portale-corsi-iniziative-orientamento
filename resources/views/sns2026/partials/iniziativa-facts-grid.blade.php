{{-- Griglia fatti iniziativa (destinatari, modalità, dove, termine). Variabile: $iniziativa. --}}
@php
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
@endphp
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