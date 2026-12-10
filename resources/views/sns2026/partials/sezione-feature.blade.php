{{-- Sezione testo + immagine (layout 2026). Variabili: $sezione, $pagina. --}}
@php
    $imageFirst = $sezione->isImageFirst();
    $imageUrl = $sezione->codice ? $pagina->getFotoUrl($sezione->codice) : null;
    $imageAlt = $sezione->codice ? $pagina->getFotoAlt($sezione->codice, $sezione->titolo_it) : $sezione->titolo_it;
    $sectionId = $sezione->codice ?: ('sezione-' . $sezione->id);
@endphp

<section class="section" id="{{ $sectionId }}">
    <div class="container">
        <div class="row g-4 align-items-center school-feature">
            @if ($imageFirst && $imageUrl)
                <div class="col-12 col-lg-4">
                    <img src="{{ $imageUrl }}" alt="{{ $imageAlt }}" loading="lazy">
                </div>
            @endif

            <div class="col-12 col-lg-8 prose">
                @if ($sezione->eyebrow_it)
                    <span class="eyebrow">{{ $sezione->eyebrow_it }}</span>
                @endif
                @if ($sezione->titolo_it)
                    <h2>{{ $sezione->titolo_it }}</h2>
                @endif
                {!! $sezione->testo_it !!}
                @if ($sezione->link && $sezione->link_testo)
                    <p>
                        <a class="text-link" href="{{ $sezione->link }}">{{ $sezione->link_testo }}</a>
                    </p>
                @endif
            </div>

            @if (! $imageFirst && $imageUrl)
                <div class="col-12 col-lg-4">
                    <img src="{{ $imageUrl }}" alt="{{ $imageAlt }}" loading="lazy">
                </div>
            @endif
        </div>
    </div>
</section>
