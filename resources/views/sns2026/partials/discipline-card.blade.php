{{-- Card area disciplinare (layout_2026_10_07 disciplineCard). Variabili: $title, $text, $url (opz.), $tutors (opz.). --}}
<article class="it-card it-card-height-full rounded shadow-sm discipline-card">
    <h3 class="it-card-title">{{ $title }}</h3>
    <div class="it-card-body">
        @if (! empty($text))
            <p class="it-card-text discipline-description">{{ $text }}</p>
        @endif
        @if (isset($tutors))
            <p class="discipline-tutors">
                <span class="availability-dot" aria-hidden="true"></span>
                <span><strong>{{ $tutors }}</strong> tutor disponibili</span>
            </p>
        @endif
        @if (! empty($url))
            <a class="text-link" href="{{ $url }}">
                Scopri di più
                <span class="visually-hidden">: {{ $title }}</span>
                <svg class="icon icon-sm" aria-hidden="true"><use href="{{ Theme::url('svg/sprites.svg') }}#it-arrow-right"></use></svg>
            </a>
        @endif
    </div>
</article>
