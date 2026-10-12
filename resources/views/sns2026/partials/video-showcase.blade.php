{{--
    Sezione video in evidenza (layout_2026_10_07).
    Variabili: $featured (video), $previews (collection), slot/partial per card opzionale.
--}}
<section class="video-showcase" aria-labelledby="featured-video-title">
    <div class="section-head">
        <div>
            <span class="eyebrow">Da guardare</span>
            <h2 id="featured-video-title">Video in evidenza</h2>
        </div>
        <a class="text-link" href="#tutti-i-video">
            Esplora tutti i video
            <svg class="icon" aria-hidden="true">
                <use href="{{ Theme::url('svg/sprites.svg') }}#it-arrow-down"></use>
            </svg>
        </a>
    </div>
    <div class="video-showcase-grid">
        <div class="video-showcase-main">
            @include('sns2026.partials.video-card', ['video' => $featured, 'featured' => true])
        </div>
        <div class="video-showcase-previews" aria-label="Altri video">
            @foreach ($previews as $video)
                @include('sns2026.partials.video-card', ['video' => $video, 'featured' => false])
            @endforeach
        </div>
    </div>
</section>
