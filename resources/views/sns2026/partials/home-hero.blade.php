{{-- Hero homepage (layout_2026_10_07). Variabile: $copertina (Copertina). --}}
@php
    $heroFoto = $copertina->fotos->first();
    $heroImage = $heroFoto?->getUrl() ?: Theme::url('/assets/bg-hero-index.png');
    $heroCaption = $heroFoto?->nome;
    $heroImageAlt = $heroFoto?->descrizione ?: ($copertina->titolo_it ?: '');
    $heroTitle = $copertina->titolo_it ?: "Scopri il tuo futuro, costruisci l'eccellenza.";
    $heroLead = $copertina->sottotitolo_it ?: "Entra nella Normale: attività, corsi residenziali, incontri e opportunità di orientamento per studentesse e studenti delle scuole superiori.";
    $heroOcchiello = $copertina->occhiello_it;
    $heroCtaPrimaryText = $copertina->call_to_action ?: 'Candidati per i corsi di orientamento';
    $heroCtaPrimaryLink = $copertina->link ?: '/candidature';
    $heroCtaSecondaryText = $copertina->call_to_action_2;
    $heroCtaSecondaryLink = $copertina->link_2;
    $hasCaption = filled($heroCaption);
    $hasHeroActions = ($heroCtaPrimaryText && $heroCtaPrimaryLink)
        || ($heroCtaSecondaryText && $heroCtaSecondaryLink);

    $heroOverlayPercent = max(0, min(100, (int) ($impostazioni->hero_overlay_opacity ?? 45)));
    $heroOverlayOpacity = $heroOverlayPercent / 100;
@endphp

<section
    @class([
        'it-hero-wrapper it-dark it-overlay home-hero',
        'hero-with-caption' => $hasCaption,
    ])
    style="--sns-hero-overlay-opacity: {{ $heroOverlayOpacity }}"
>
    <div class="img-responsive-wrapper">
        <div class="img-responsive">
            <div class="img-wrapper">
                <img
                    src="{{ $heroImage }}"
                    alt="{{ $hasCaption ? '' : $heroImageAlt }}"
                    fetchpriority="high"
                >
            </div>
        </div>
    </div>
    <div class="container">
        <div class="row">
            <div class="col-12">
                <div class="it-hero-text-wrapper bg-dark">
                    @if ($heroOcchiello)
                        <span class="it-category">{{ $heroOcchiello }}</span>
                    @endif
                    <h1>
                        @if ($hasCaption && str_contains($heroTitle, ', '))
                            @php
                                [$heroTitleLine1, $heroTitleLine2] = explode(', ', $heroTitle, 2);
                            @endphp
                            <span class="hero-title-line">{{ $heroTitleLine1 }},</span>
                            <span class="hero-title-line">{{ $heroTitleLine2 }}</span>
                        @else
                            {{ $heroTitle }}
                        @endif
                    </h1>
                    @if ($heroLead)
                        <p>{{ $heroLead }}</p>
                    @endif
                    @if ($hasHeroActions)
                        <div class="it-btn-container d-flex flex-wrap gap-3">
                            @if ($heroCtaPrimaryText && $heroCtaPrimaryLink)
                                <a class="btn btn-light" href="{{ $heroCtaPrimaryLink }}">
                                    {{ $heroCtaPrimaryText }}
                                </a>
                            @endif
                            @if ($heroCtaSecondaryText && $heroCtaSecondaryLink)
                                <a class="btn btn-outline-light" href="{{ $heroCtaSecondaryLink }}">
                                    {{ $heroCtaSecondaryText }}
                                </a>
                            @endif
                        </div>
                    @endif
                </div>
            </div>
        </div>
    </div>
    @if ($hasCaption)
        <div class="section hero-credit-section">
            <div class="container hero-credit-container">
                <p class="hero-caption">{{ $heroCaption }}</p>
            </div>
        </div>
    @endif
</section>
