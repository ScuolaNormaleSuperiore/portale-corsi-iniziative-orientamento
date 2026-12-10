{{-- Card corso (layout activity-card, come iniziativa-card). Variabili: $corso (Corso); opzionale $iniziativa. --}}
@php
    use App\Services\FormatValues;

    $iniziativaCollegata = $iniziativa ?? $corso->iniziativa;
    $url = route('info-corso', $corso);
    $picture = $corso->picture ?? '/imagecache/orig/0';
    $pictureAlt = $corso->picture_alt ?? $corso->titolo;

    $abstract = '';
    if ($corso->descrizione) {
        if (preg_match('/<p[^>]*>(.*?)<\/p>/is', $corso->descrizione, $matches)) {
            $abstract = FormatValues::richTextExcerpt($matches[1]);
        } else {
            $abstract = FormatValues::richTextExcerpt($corso->descrizione);
        }
    }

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
@endphp

@php
    $wrapInColumn = $wrapInColumn ?? true;
    $columnClass = $columnClass ?? 'col-12 col-md-6 col-lg-4';
    $bare = $bare ?? false;
    $cardSurfaceClass = $bare ? '' : 'rounded shadow-sm border';
@endphp

@if ($wrapInColumn)
<div class="{{ $columnClass }}">
@endif
    <article
        id="corso-{{ $corso->id }}"
        class="it-card it-card-image it-card-height-full {{ $cardSurfaceClass }} activity-card corso-card"
    >
        <h3 class="it-card-title">
            <a href="{{ $url }}">{{ $corso->titolo }}</a>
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
            @if ($iniziativaCollegata?->categorie?->isNotEmpty())
                <div class="activity-card-types">
                    @foreach ($iniziativaCollegata->categorie as $categoria)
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
        @if ($dateText || $locationText || $url)
            <footer class="it-card-footer activity-card-footer">
                @if ($dateText)
                    <div class="activity-availability corso-card-course-info corso-card-course-info--date">
                        <svg class="icon" aria-hidden="true">
                            <use href="{{ Theme::url('svg/sprites.svg') }}#it-calendar"></use>
                        </svg>
                        <div>
                            <span>{{ $dateText }}</span>
                        </div>
                    </div>
                @endif
                @if ($locationText)
                    <div class="activity-availability corso-card-course-info corso-card-course-info--location">
                        <svg class="icon" aria-hidden="true">
                            <use href="{{ Theme::url('svg/sprites.svg') }}#it-map-marker-circle"></use>
                        </svg>
                        <div>
                            <span>{{ $locationText }}</span>
                        </div>
                    </div>
                @endif
                @if ($url)
                    <a class="read-more text-link" href="{{ $url }}">
                        <span>Dettagli del corso<span class="visually-hidden">: {{ $corso->titolo }}</span></span>
                        <svg class="icon icon-sm" aria-hidden="true">
                            <use href="{{ Theme::url('svg/sprites.svg') }}#it-arrow-right"></use>
                        </svg>
                    </a>
                @endif
            </footer>
        @endif
    </article>
@if ($wrapInColumn)
</div>
@endif