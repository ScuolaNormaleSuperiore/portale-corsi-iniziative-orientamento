{{-- Card servizio homepage (layout_2026_10_07). --}}
<div class="{{ $columnClass ?? 'col-12 col-md-6' }}">
    <article class="it-card it-card-inline it-card-image it-card-height-full rounded shadow-sm border service-card">
        <div class="it-card-inline-content">
            <h3 class="it-card-title">
                <a href="{{ $url }}">{{ $title }}</a>
            </h3>
            <div class="it-card-body">
                <p class="it-card-text">{{ $text }}</p>
                @if (! empty($metaItems))
                    <p class="service-availability">
                        <svg class="icon" aria-hidden="true">
                            <use href="{{ Theme::url('svg/sprites.svg') }}#it-{{ $metaIcon }}"></use>
                        </svg>
                        <span class="service-availability-lines">
                            @foreach ($metaItems as $meta)
                                <strong>{{ $meta }}</strong>
                            @endforeach
                        </span>
                    </p>
                @endif
            </div>
            <footer class="it-card-footer">
                <a class="text-link" href="{{ $url }}">
                    {{ $linkLabel }}
                    <svg class="icon" aria-hidden="true">
                        <use href="{{ Theme::url('svg/sprites.svg') }}#it-arrow-right"></use>
                    </svg>
                </a>
            </footer>
        </div>
        <div class="it-card-image-wrapper">
            <figure class="figure img-full">
                <img
                    src="{{ $image }}"
                    alt=""
                    loading="lazy"
                    width="240"
                    height="480"
                >
            </figure>
        </div>
    </article>
</div>
