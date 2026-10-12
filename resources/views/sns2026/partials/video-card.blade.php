@php
    $featured = $featured ?? false;
    $url = $video['url'] ?? $video['link'] ?? '#';
    $external = str_starts_with($url, 'http');
    $title = $video['title'] ?? '';
    $thumb = $video['thumb'] ?? $video['image'] ?? '';
    $category = $video['category'] ?? '';
@endphp

<article @class(['it-card', 'it-card-image', 'it-card-height-full', 'home-video-card', 'home-video-featured' => $featured])>
    <h3 class="it-card-title">
        <a
            href="{{ $url }}"
            @if ($external) target="_blank" rel="noopener noreferrer" @endif
        >
            {{ $title }}
            <span class="visually-hidden"> — Guarda il video@if ($external), nuova scheda @endif</span>
        </a>
    </h3>
    <div class="it-card-image-wrapper">
        <div class="ratio ratio-16x9 video-js vjs-theme-bootstrap-italia vjs-big-play-centered sns-video-poster">
            <figure class="figure img-full">
                <img src="{{ $thumb }}" alt="" loading="lazy" width="640" height="360">
            </figure>
            <a
                class="vjs-big-play-button sns-video-play"
                href="{{ $url }}"
                @if ($external) target="_blank" rel="noopener noreferrer" @endif
                aria-label="Guarda {{ $title }}"
            ></a>
        </div>
    </div>
    @if ($category)
        <footer class="it-card-footer">
            <span class="video-destination">{{ $category }}</span>
        </footer>
    @endif
</article>
