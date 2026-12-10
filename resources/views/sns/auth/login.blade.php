@extends('layouts.app')
@section('content-body')

    <div class="container-fluid px-0">
        @include('sns2026.partials.page-banner', [
            'title' => 'Accedi e partecipa',
            'lead' => 'Scegli la modalità di accesso adatta alla tua situazione per candidarti alle attività di orientamento.',
            'breadcrumbs' => [
                'Home' => '/',
                'Accesso' => '#',
            ],
        ])

        <div class="container page-content">
            @if (! empty($descrizione->testo_it))
                <div class="prose col-12 col-lg-8">
                    {!! $descrizione->testo_it !!}
                </div>
            @else
                <p>
                    Prima di iniziare, consulta
                    <a href="/pagina-orientamento/guida-alla-compilazione-della-candidatura-1">la guida alla candidatura</a>
                    per conoscere dati e documenti richiesti.
                </p>
            @endif

            @if (isset($saml2Error) && $saml2Error)
                <div class="alert alert-danger mt-4" role="alert">
                    Si è verificato un inconveniente tecnico con il login tramite SPID. Si prega di riprovare.
                </div>
            @endif

            @if (isset($errors) && is_object($errors) && $errors->any())
                @foreach ($errors->all() as $error)
                    <div class="alert alert-danger mt-4" role="alert">
                        {{ $error }}
                    </div>
                @endforeach
            @elseif (isset($errors) && is_array($errors) && count($errors) > 0)
                @foreach ($errors as $error)
                    <div class="alert alert-danger mt-4" role="alert">
                        {{ $error }}
                    </div>
                @endforeach
            @endif

            <div class="row g-4 mt-5">
                <div class="col-12 col-md-6">
                    <section class="it-card access-card h-100">
                        <h2 class="it-card-title">Studentesse e studenti</h2>
                        <div class="it-card-body">
                            <h3>Con identità digitale</h3>
                            <p>Accesso tramite SPID o Carta d’Identità Elettronica, secondo i requisiti del portale.</p>
                            <p class="mb-0">
                                <a class="btn btn-primary" href="/saml2/bf441d43-662c-4c96-9451-b7c8a51c21a1/login">
                                    Accedi sul portale SNS
                                </a>
                            </p>
                            <hr>
                            <h3>Senza SPID o CIE</h3>
                            <p>È disponibile un account dedicato, anche per le persone minorenni o residenti all’estero.</p>
                            <p class="mb-0">
                                <a class="text-link" href="/login-classic">
                                    Scopri l’accesso con account
                                    <svg class="icon icon-sm" aria-hidden="true"><use href="{{ Theme::url('svg/sprites.svg') }}#it-arrow-right"></use></svg>
                                </a>
                            </p>
                        </div>
                    </section>
                </div>

                <div class="col-12 col-md-6">
                    <section class="it-card access-card h-100">
                        <h2 class="it-card-title">Scuole e personale SNS</h2>
                        <div class="it-card-body">
                            <h3>Referenti scolastici</h3>
                            <p>Presenta le segnalazioni della tua scuola attraverso la procedura di accreditamento dedicata.</p>
                            <p class="mb-0">
                                <a class="text-link" href="/login-scuola">
                                    Accesso per le scuole
                                    <svg class="icon icon-sm" aria-hidden="true"><use href="{{ Theme::url('svg/sprites.svg') }}#it-arrow-right"></use></svg>
                                </a>
                            </p>
                            <hr>
                            <h3>Operatori e operatrici SNS</h3>
                            <p>Gestisci le candidature e le informazioni del portale.</p>
                            <p class="mb-0">
                                <a class="text-link" href="/saml2/bf441d43-662c-4c96-9451-b7c8a51c21a1/login">
                                    Esplora l’area gestionale
                                    <svg class="icon icon-sm" aria-hidden="true"><use href="{{ Theme::url('svg/sprites.svg') }}#it-arrow-right"></use></svg>
                                </a>
                            </p>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    </div>

@stop
