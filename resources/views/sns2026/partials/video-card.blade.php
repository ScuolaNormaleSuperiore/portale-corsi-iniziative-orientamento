@php
    $featured = $featured ?? false;
    $details = $details ?? false;

    if ($video instanceof \App\Models\Video) {
        $title = $video->titolo_it;
        $description = $video->descrizione_it ?? '';
        $category = $video->categoria?->nome_it ?? '';
        $url = match ($video->tipo) {
            'vimeo' => 'https://vimeo.com/' . $video->video_id,
            default => 'https://www.youtube.com/watch?v=' . $video->video_id,
        };
        $platformThumb = match ($video->tipo) {
            'vimeo' => 'https://vumbnail.com/' . $video->video_id . '.jpg',
            default => 'https://img.youtube.com/vi/' . $video->video_id . '/hqdefault.jpg',
        };
        $thumb = $video->fotos->first()?->getUrl() ?: $platformThumb;
        $external = true;
        $isYoutube = $video->tipo !== 'vimeo';
    } else {
        $url = $video['url'] ?? $video['link'] ?? '#';
        $external = str_starts_with($url, 'http');
        $title = $video['title'] ?? '';
        $description = $video['desc'] ?? $video['description'] ?? '';
        $thumb = $video['thumb'] ?? $video['image'] ?? '';
        $category = $video['category'] ?? '';
        $isYoutube = str_contains($url, 'youtube.com') || str_contains($url, 'youtu.be');
    }
@endphp

<article @class(['it-card', 'it-card-image', 'it-card-height-full', 'home-video-card', 'home-video-featured' => $featured])>
    <h3 class="it-card-title">
        <a
            href="{{ $url }}"
            @if ($external) target="_blank" rel="noopener noreferrer" @endif
        >
            {{ $title }}
            <span class="visually-hidden">
                — @if ($isYoutube) Guarda su YouTube@else Guarda il video @endif @if ($external), nuova scheda @endif
            </span>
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
                aria-label="@if ($isYoutube) Guarda su YouTube: @else Guarda il video: @endif{{ $title }}@if ($external) (nuova scheda) @endif"
            >
                <span class="vjs-icon-placeholder" aria-hidden="true"></span>
            </a>
        </div>
    </div>
    @if ($details && ! empty($description))
        <div class="it-card-body">
            <p class="it-card-text">{{ $description }}</p>
        </div>
    @endif
    <footer class="it-card-footer">
        @if ($category)
            <span class="chip chip-primary chip-simple">
                <span class="chip-label">{{ $category }}</span>
            </span>
        @endif
    </footer>
</article>
