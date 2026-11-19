{{-- Griglia video in evidenza: 1 principale + anteprime laterali. Variabili: $featured, $previews. --}}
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