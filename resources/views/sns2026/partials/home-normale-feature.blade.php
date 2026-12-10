{{-- Sezione homepage La Normale (layout_2026_10_07). Variabile: $pagina (PaginaLaNormale). --}}
@php
    $heroImage = $pagina->getFotoUrl('Hero');
    $heroAlt = $pagina->getFotoAlt('Hero', $pagina->titolo_it);
@endphp

<section class="section normale-section" id="about" aria-labelledby="normale-home-title">
    <div class="container">
        <span class="eyebrow">La Normale</span>
        <div class="normale-feature-group rounded shadow-sm">
            <article class="it-card it-card-inline it-card-image normale-feature">
                <div class="it-card-inline-content">
                    @if ($pagina->titolo_it)
                        <h2 class="it-card-title" id="normale-home-title">{{ $pagina->titolo_it }}</h2>
                    @endif
                    @if ($pagina->sottotitolo_it)
                        <div class="it-card-body">
                            <p class="it-card-text">{{ $pagina->sottotitolo_it }}</p>
                        </div>
                    @endif
                    <footer class="it-card-related it-card-footer">
                        <a class="btn btn-light" href="/la-normale">
                            Scopri la Normale
                            <svg class="icon" aria-hidden="true">
                                <use href="{{ Theme::url('svg/sprites.svg') }}#it-arrow-right"></use>
                            </svg>
                        </a>
                    </footer>
                </div>
                @if ($heroImage)
                    <div class="it-card-image-wrapper">
                        <div class="ratio ratio-1x1">
                            <figure class="figure img-full">
                                <img
                                    src="{{ $heroImage }}"
                                    alt="{{ $heroAlt }}"
                                    loading="lazy"
                                    width="1200"
                                    height="786"
                                >
                            </figure>
                        </div>
                    </div>
                @endif
            </article>
            @if ($pagina->statistiche->isNotEmpty())
                <div class="row g-0 mb-0 normale-facts">
                    @foreach ($pagina->statistiche as $stat)
                        <div class="col-6 col-lg-3">
                            <dl class="normale-fact mb-0">
                                <dt>{{ $stat->etichetta_it }}</dt>
                                <dd>{{ $stat->valore }}</dd>
                            </dl>
                        </div>
                    @endforeach
                </div>
            @endif
        </div>
    </div>
</section>
