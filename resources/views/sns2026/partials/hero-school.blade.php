{{--
    Hero pagina La Normale (layout_2026_10_07).
    Variabili: $title, $lead, $image, $imageAlt (opz.), $breadcrumbItems (opz. array di stringhe o [label, url]).
--}}
@php
    $breadcrumbItems = $breadcrumbItems ?? ['La Normale'];
    $heroOverlayPercent = max(0, min(100, (int) ($impostazioni->hero_la_normale_overlay_opacity ?? 68)));
    $heroOverlayOpacity = $heroOverlayPercent / 100;
@endphp

<header class="school-page-hero">
    <section
        class="it-hero-wrapper it-dark it-overlay"
        style="--sns-hero-overlay-opacity: {{ $heroOverlayOpacity }}"
    >
        <div class="img-responsive-wrapper">
            <div class="img-responsive">
                <div class="img-wrapper">
                    <img
                        src="{{ $image }}"
                        alt="{{ $imageAlt ?? '' }}"
                        fetchpriority="high"
                    >
                </div>
            </div>
        </div>
        <div class="container">
            <div class="row">
                <div class="col-12">
                    <div class="it-hero-text-wrapper bg-dark">
                        <nav aria-label="Breadcrumb">
                            <ol class="breadcrumb">
                                @foreach ($breadcrumbItems as $item)
                                    @php
                                        $label = is_array($item) ? $item[0] : $item;
                                        $url = is_array($item) ? ($item[1] ?? null) : null;
                                        $isLast = $loop->last;
                                    @endphp
                                    <li @class(['breadcrumb-item', 'active' => $isLast]) @if ($isLast) aria-current="page" @endif>
                                        @if (! $isLast && $url)
                                            <a href="{{ $url }}">{{ $label }}</a>
                                        @else
                                            {{ $label }}
                                        @endif
                                    </li>
                                @endforeach
                            </ol>
                        </nav>
                        <span class="it-category">La Normale</span>
                        <h1>{{ $title }}</h1>
                        @if (! empty($lead))
                            <p>{{ $lead }}</p>
                        @endif
                    </div>
                </div>
            </div>
        </div>
    </section>
</header>
