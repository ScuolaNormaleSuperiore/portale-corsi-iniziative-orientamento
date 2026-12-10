{{-- Riga iniziativa + azioni candidatura (area personale). Variabili: $iniziativa, $ruolo. --}}
@php
    $candidature = $iniziativa->authcandidature;
    $scuolaCandidatureStats = null;
    if ($ruolo == 'Scuola') {
        $scuolaCandidatureStats = [
            'count' => $candidature->count(),
            'disponibili' => is_null($iniziativa->max_candidature_scuola)
                ? 'Illimitate'
                : max(0, $iniziativa->max_candidature_scuola - $candidature->count()),
        ];
    }
@endphp

<div class="col-12 col-xl-6">
    <div class="candidatura-iniziativa-item">
        <div class="candidatura-iniziativa-item__layout">
            <div class="candidatura-iniziativa-item__card">
                @include('sns2026.partials.iniziativa-card', [
                    'iniziativa' => $iniziativa,
                    'wrapInColumn' => false,
                    'bare' => true,
                    'scuolaCandidatureStats' => $scuolaCandidatureStats,
                ])
            </div>
            <aside class="candidatura-iniziativa-item__actions" aria-label="Gestione candidature per {{ $iniziativa->titolo }}">
                @include('sns2026.partials.candidatura-iniziativa-actions', [
                    'iniziativa' => $iniziativa,
                    'ruolo' => $ruolo,
                    'candidature' => $candidature,
                ])
            </aside>
        </div>
    </div>
</div>
