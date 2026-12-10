{{-- Card tutor (layout_2026_10_07). Variabile: $studente (StudenteOrientamento). --}}
@php
    $fullName = trim($studente->nome . ' ' . $studente->cognome);
    $photoUrl = $studente->picture;
@endphp
<article class="it-card it-card-height-full rounded border shadow-sm tutor-card">
    <h2 class="it-card-title">{{ $fullName }}</h2>
    <div class="it-card-body">
        @if ($photoUrl)
            <div class="avatar size-lg tutor-avatar tutor-avatar--photo" aria-hidden="true">
                <img src="{{ $photoUrl }}" alt="">
            </div>
        @else
            <div class="avatar size-lg tutor-avatar" aria-hidden="true">
                <span>{{ $studente->initials }}</span>
            </div>
        @endif

        @if ($studente->materia?->nome_it)
            <p class="fw-semibold tutor-discipline">{{ $studente->materia->nome_it }}</p>
        @endif

        @if ($studente->descrizione_it)
            <div class="it-card-text tutor-bio">{!! $studente->descrizione_it !!}</div>
        @endif

        @if (! empty($studente->email) || ! empty($studente->link))
            <div class="actions mt-4">
                @if (! empty($studente->email))
                    <a class="btn btn-primary" href="mailto:{{ $studente->email }}">Scrivimi</a>
                @endif
                @if (! empty($studente->link))
                    <a class="btn btn-outline-primary" href="{{ $studente->link }}" target="_blank" rel="noopener noreferrer">Appuntamento online</a>
                @endif
            </div>
        @endif
    </div>

    @if (! empty($studente->email))
        <footer class="it-card-related it-card-footer tutor-card-footer visually-hidden" aria-hidden="true">
            <span>Contattabile via email</span>
        </footer>
    @endif
</article>
