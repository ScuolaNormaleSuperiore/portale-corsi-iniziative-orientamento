{{-- Card iniziativa (layout_2026_10_07 activityCard). Variabile: $iniziativa (Iniziativa). --}}
@php
    use App\Services\FormatValues;

    $url = route('dettaglio-iniziativa', $iniziativa);
    $corso = $iniziativa->corsi->first(fn ($c) => (bool) $c->homepage)
        ?? $iniziativa->corsi->first();
    $corsoImmagine = $corso ?? $iniziativa->corsi->first();
    $picture = $corsoImmagine?->picture ?? '/imagecache/orig/0';
    $pictureAlt = $corsoImmagine?->picture_alt ?? $iniziativa->titolo;

    $abstract = '';
    if ($iniziativa->descrizione) {
        if (preg_match('/<p[^>]*>(.*?)<\/p>/is', $iniziativa->descrizione, $matches)) {
            $abstract = FormatValues::richTextExcerpt($matches[1]);
        } else {
            $abstract = FormatValues::richTextExcerpt($iniziativa->descrizione);
        }
    }

    $candidatureAperte = false;
    $availability = null;
    if ($iniziativa->data_apertura && $iniziativa->data_chiusura) {
        $now = now()->startOfDay();
        $apertura = \Carbon\Carbon::parse($iniziativa->data_apertura)->startOfDay();
        $chiusura = \Carbon\Carbon::parse($iniziativa->data_chiusura)->startOfDay();
        $candidatureAperte = $now->gte($apertura) && $now->lte($chiusura);
        $deadlineText = 'Termine candidature: ' . $chiusura->locale('it_IT')->translatedFormat('j F Y');

        if ($now->lt($apertura)) {
            $availability = ['state' => 'coming', 'label' => 'Prossimamente', 'text' => $deadlineText, 'icon' => 'it-calendar'];
        } elseif ($now->gt($chiusura)) {
            $availability = ['state' => 'closed', 'label' => 'Candidature chiuse', 'text' => $deadlineText, 'icon' => 'it-lock'];
        } else {
            $availability = ['state' => 'open', 'label' => 'Candidature aperte', 'text' => $deadlineText, 'icon' => 'it-check-circle'];
        }
    }
@endphp

@php
    $wrapInColumn = $wrapInColumn ?? true;
    $columnClass = $columnClass ?? 'col-12 col-md-6 col-lg-4';
    $scuolaCandidatureStats = $scuolaCandidatureStats ?? null;
    $bare = $bare ?? false;
    $cardSurfaceClass = $bare ? '' : 'rounded shadow-sm border';
@endphp

@if ($wrapInColumn)
<div
    class="{{ $columnClass }} home-iniziativa-item"
    data-categorie="{{ $iniziativa->categorie->pluck('id')->implode(',') }}"
    data-aperte="{{ $candidatureAperte ? '1' : '0' }}"
>
@endif
    <article class="it-card it-card-image it-card-height-full {{ $cardSurfaceClass }} activity-card">
        <h3 class="it-card-title">
            @if ($url)
                <a href="{{ $url }}">{{ $iniziativa->titolo }}</a>
            @else
                {{ $iniziativa->titolo }}
            @endif
        </h3>
        <div class="it-card-image-wrapper">
            <div class="ratio activity-card-ratio">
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
        </div>
        <div class="it-card-body">
            @if ($iniziativa->categorie->isNotEmpty())
                <div class="activity-card-types">
                    @foreach ($iniziativa->categorie as $categoria)
                        <span class="chip chip-simple">
                            <span class="chip-label">{{ $categoria->nome }}</span>
                        </span>
                    @endforeach
                </div>
            @endif
            @if ($abstract)
                <p class="it-card-text activity-card-excerpt">{{ $abstract }}</p>
            @endif
        </div>
        @if ($availability || $url || $scuolaCandidatureStats)
            <footer class="it-card-footer activity-card-footer">
                @if ($availability)
                    <div @class(['activity-availability', 'availability-' . $availability['state']])>
                        <svg class="icon" aria-hidden="true">
                            <use href="{{ Theme::url('svg/sprites.svg') }}#{{ $availability['icon'] }}"></use>
                        </svg>
                        <div>
                            <strong>{{ $availability['label'] }}</strong>
                            <span>{{ $availability['text'] }}</span>
                        </div>
                    </div>
                @endif
                @if ($url)
                    <a class="read-more text-link" href="{{ $url }}">
                        <span>Scopri l'attività<span class="visually-hidden">: {{ $iniziativa->titolo }}</span></span>
                        <svg class="icon icon-sm" aria-hidden="true">
                            <use href="{{ Theme::url('svg/sprites.svg') }}#it-arrow-right"></use>
                        </svg>
                    </a>
                @endif
                @if ($scuolaCandidatureStats)
                    <div class="activity-card-scuola-footer">
                        <p class="mb-0">
                            Candidature effettuate dalla scuola:
                            <strong>{{ $scuolaCandidatureStats['count'] }}</strong>
                        </p>
                        <p class="mb-0">
                            Candidature ancora disponibili per la scuola:
                            <strong>{{ $scuolaCandidatureStats['disponibili'] }}</strong>
                        </p>
                    </div>
                @endif
            </footer>
        @endif
    </article>
@if ($wrapInColumn)
</div>
@endif
