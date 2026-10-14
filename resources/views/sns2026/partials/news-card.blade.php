@php
    $date = \Carbon\Carbon::parse($feed['date'])->locale('it_IT');
    $dateLabel = $date->day . ' ' . $date->monthName . ' ' . $date->year;
@endphp

<div class="col-12 col-md-6 col-lg-4">
    <article class="it-card it-card-image it-card-height-full rounded shadow-sm border news-card">
        <h3 class="it-card-title">
            <a href="{{ $feed['link'] }}" target="_blank" rel="noopener noreferrer">
                {!! $feed['title'] !!}
                <svg class="icon icon-sm" aria-hidden="true">
                    <use href="{{ Theme::url('svg/sprites.svg') }}#it-external-link"></use>
                </svg>
                <span class="visually-hidden"> (NormaleNews, sito esterno)</span>
            </a>
        </h3>
        <div class="it-card-image-wrapper">
            <div class="ratio ratio-16x9">
                <figure class="figure img-full">
                    <img
                        src="{{ $feed['media'] }}"
                        alt=""
                        loading="lazy"
                        width="640"
                        height="360"
                    >
                </figure>
            </div>
        </div>
        <footer class="it-card-related it-card-footer">
            <svg class="icon" aria-hidden="true">
                <use href="{{ Theme::url('svg/sprites.svg') }}#it-calendar"></use>
            </svg>
            <time class="it-card-date" datetime="{{ $date->toDateString() }}">
                <span class="visually-hidden">Pubblicata il </span>{{ $dateLabel }}
            </time>
        </footer>
    </article>
</div>
