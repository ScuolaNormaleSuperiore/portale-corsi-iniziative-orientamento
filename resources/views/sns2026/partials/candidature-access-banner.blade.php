@php
    $showCandidatureAccessBanner = auth()->check()
        && in_array($ruolo ?? '', ['Studente', 'Scuola'], true)
        && ! request()->routeIs('candidature', 'candidature-post', 'candidatura.*');
@endphp

@if ($showCandidatureAccessBanner)
    <div class="candidature-access-bar-wrap">
        <div class="container">
            <div class="candidature-access-bar">
                <p class="candidature-access-bar-message">
                    @if (($ruolo ?? '') === 'Scuola')
                        Da qui puoi candidare gli studenti e seguire lo stato delle domande.
                    @else
                        Consulta o completa le tue candidature alle iniziative.
                    @endif
                </p>
                <a class="btn btn-primary btn-sm" href="{{ route('candidature') }}">Gestisci candidature</a>
            </div>
        </div>
    </div>
@endif
