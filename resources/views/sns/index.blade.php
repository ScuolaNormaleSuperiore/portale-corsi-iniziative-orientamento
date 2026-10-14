@extends('layouts.app')
@section('content-body')
    <div class="container-fluid px-0">
        <h1 class="visually-hidden">Homepage</h1>


        @if($avvisi->count() > 0 || request()->get('newsletterconfirmed'))
            <section class="my-2 px-2 bg-white d-flex flex-column gap-2">
                @if(request()->get('newsletterconfirmed'))
                    <div class="alert alert-success mb-0" role="alert">
                        Il tuo indirizzo email è stato aggiunto alla nostra newsletter
                    </div>
                @endif
                @foreach ($avvisi as $avviso)
                    <div class="alert alert-{{$avviso->tipo ?: 'success'}} mb-0" role="alert">
                        {!! $avviso->descrizione !!}
                    </div>
                @endforeach
            </section>
        @endif


        @php
            $heroText = $copertina->titolo_it ?: "Scopri il tuo futuro, costruisci l'eccellenza: entra alla Normale.";
            $heroCallToAction = $copertina->call_to_action ?: "Candidati per i corsi di orientamento";
            $heroLink = $copertina->link ?: "/candidature";
        @endphp
        <section class="it-hero-wrapper it-dark
            @if ($copertina->picture) it-overlay @endif
        ">
            <!-- - img-->
            <div class="img-responsive-wrapper">
                <div class="img-responsive">
                    <div class="img-wrapper"><img
                            src="{{$copertina->picture ?: Theme::url('/assets/bg-hero-index.png')}}"
                            title="{{$copertina->picture_alt}}"
                            alt="{{$copertina->picture_alt}}">
                    </div>
                </div>
            </div>
            <!-- - texts-->
            <div class="container">
                <div class="row">
                    <div class="col-12">
                        <div class="it-hero-text-wrapper bg-dark">
                            <h2 class="fw-bold @if ($copertina->picture) text-white @endif">{{$heroText}}</h2>
                            <div class="it-btn-container"><a class="btn btn-sm btn-secondary" href="{{$heroLink}}">
                                    {{$heroCallToAction}}
                                </a></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>




        {{--        Pagine orientamento--}}

        <section style="background-color:#F4FAFB" class="pt-5">

            <div class="container">
                <h2>Conosci le attività di orientamento</h2>
                <p class="" style="color:#2F475E;">Scopri le opportunità offerte per partecipare ad eventi di
                    orientamento, visitare i luoghi della Normale e vivere esperienze educative uniche.</p>
                <div class="row pb-5">
                    <div class="card-wrapper card-teaser-wrapper card-teaser-block-3">
                        <!--start card-->
                        @foreach($pagine as $pagina)
                            @include('components.card-orientamento',['pagina' => $pagina])
                        @endforeach

                    </div>
                </div>

                <div class="d-flex justify-content-end pb-5">
                    <a href="/orientamento">
                        <button type="button" class="btn btn-outline-primary">
                            Scopri l'orientamento
                            <svg class="icon icon-primary">
                                <use href="{{Theme::url('svg/sprites.svg')}}#it-arrow-right"></use>
                            </svg>
                        </button>
                    </a>
                </div>
            </div>
        </section>
            {{--        Corsi--}}

            @if ($corsi->count() > 0)
                <section style="background-color:white;" class="pt-5 border-bottom">

                    <div class="container">
                        <h2>Attività in corso</h2>
                        {{--                <p class="" style="color:#2F475E;">Scopri le opportunità offerte per partecipare ad eventi di--}}
                        {{--                    orientamento, visitare i luoghi della Normale e vivere esperienze educative uniche.</p>--}}
                        <div class="row pb-5">
                            <div class="card-wrapper card-teaser-wrapper card-teaser-block-3">
                                <!--start card-->
                                @foreach($corsi as $corso)
                                    @include('components.card-corso',['corso' => $corso])
                                @endforeach

                            </div>
                        </div>

                    </div>
                </section>
            @endif


            {{-- Per saperne di più --}}

            <section class="evidence-section">
                <div class=""
                     {{--                 style="background: linear-gradient(to bottom, #B8D9E2 50%, #FFFFFF 50%);"--}}
                     style="background-color: #B8D9E2;margin-bottom:-120px;min-height:260px;padding-top:40px;"
                >
                    <div class="container" style="">
                        <div class="row">
                            <h2 class="text-center">Parla con noi</h2>
                        </div>
                    </div>
                </div>
                <div class="container" style="background-color: transparent">
                    <div class="row">
                        <div class="col-12 col-lg-6">
                            @include('components/card-img-bottom',['title' => "Parla con noi",
                                    'subtitle' =>  "chiedi al nostro chatbot o contatta direttamente i nostri operatori",
                                    'img' =>  Theme::url('/assets/img1.png'),
                                    'link' => '/chat',
                                    ])
                        </div>
                        <div class="col-12 col-lg-6">
                            @include('components/card-img-bottom',['title' => "Sportello da studente a studente",
                                    'subtitle' =>  "incontra online studenti e studentesse Tutor",
                                    'img' =>  Theme::url('/assets/img2.png'),
                                    'link' => '/sportello-studenti',
                                    ])
                        </div>
                    </div>
                </div>
            </section>

        {{-- La scuola --}}
        @if (! empty($paginaLaNormale) && $paginaLaNormale->attivo)
            @include('sns2026.partials.home-normale-feature', ['pagina' => $paginaLaNormale])
        @endif


        {{-- News --}}
        @if ($impostazioni->news_attive && count($feeds) > 0)
            <section class="section" id="news">
                <div class="container">
                    <div class="section-head">
                        <div>
                            <span class="eyebrow">News</span>
                            <h2>News della Normale</h2>
                            <p>Le ultime notizie dal mondo accademico e della ricerca.</p>
                        </div>
                        <div class="news-external-destination">
                            <a
                                class="text-link"
                                href="https://normalenews.sns.it/"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <span class="h6">Tutte le notizie su NormaleNews</span>
                                <svg class="icon" aria-hidden="true">
                                    <use href="{{ Theme::url('svg/sprites.svg') }}#it-external-link"></use>
                                </svg>
                            </a>
                            <span>Le notizie si aprono su normalenews.sns.it · Sito esterno</span>
                        </div>
                    </div>
                    <div class="row g-4 news-grid">
                        @foreach ($feeds as $feed)
                            @include('sns2026.partials.news-card', ['feed' => $feed])
                        @endforeach
                    </div>
                </div>
            </section>
        @endif


        {{-- Video --}}
        @if ($video->count() > 0)
            <section class="section section-tinted" id="video">
                <div class="container">
                    <div class="section-head">
                        <div>
                            <span class="eyebrow">Video</span>
                            <h2>Voci e volti della Normale</h2>
                            <p>Ricercatrici, ricercatori e allievi raccontano la vita e gli studi alla Scuola Normale.</p>
                        </div>
                        <a class="text-link" href="/archivio-video">
                            Tutti i video
                            <svg class="icon" aria-hidden="true">
                                <use href="{{ Theme::url('svg/sprites.svg') }}#it-arrow-right"></use>
                            </svg>
                        </a>
                    </div>
                    <div class="home-video-grid">
                        @foreach ($video as $index => $singleVideo)
                            @include('sns2026.partials.video-card', [
                                'video' => $singleVideo,
                                'featured' => $index === 0,
                            ])
                        @endforeach
                    </div>
                </div>
            </section>
        @endif

        {{-- Newsletter --}}

        <!--<section class="pt-5" style="background: #B8D9E2;">
            <div class="container text-center">
                <h2 class="">Vuoi rimanere aggiornato sulle nostre attività?</h2>
                <p>Iscriviti per ricevere la nostra newsletter</p>

                <div class="row pt-4">
                    <div class="col-12 col-lg-6 m-auto">
                        <div class="form-group">
                            <label class="active" for="exampleInputTime">Email</label>
                            <div class="input-group mb-3 newsletter-form">
                                <input type="email" required class="form-control"
                                       placeholder="Inserisci la tua email"
                                       aria-label="Inserisci la tua email">
                                <div class="input-group-append">
                                    <button class="btn btn-primary" type="button" id="button-3">Iscriviti</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>

        </section>-->

        {{-- Eventi --}}
        @if ($impostazioni->eventi_attivi && $eventi->count() > 0)
            <section class="section section-tinted" id="eventi">
                <div class="container">
                    <div class="section-head">
                        <div>
                            <span class="eyebrow">Prossimi eventi</span>
                            <h2>Eventi in calendario</h2>
                            <p>Appuntamenti aperti al pubblico, open day e incontri organizzati dalla Scuola Normale.</p>
                        </div>
                        <a class="text-link" href="/archivio-eventi">
                            Calendario completo
                            <svg class="icon" aria-hidden="true">
                                <use href="{{ Theme::url('svg/sprites.svg') }}#it-arrow-right"></use>
                            </svg>
                        </a>
                    </div>
                    <ul class="home-event-list">
                        @foreach ($eventi as $evento)
                            @include('sns2026.partials.home-event-card', ['evento' => $evento])
                        @endforeach
                    </ul>
                </div>
            </section>
        @endif
        {{--        Evento speciale --}}

        <!--@if($eventoSpeciale)

            <section class="pt-5 it-hero-wrapper it-dark it-overlay bg-white it-hero-small-size">
                <!-- - img-->
                <div class="img-responsive-wrapper">
                    <div class="img-responsive">
                        <div class="img-wrapper">
                            <img src="{{$eventoSpeciale->picture}}"
                                 title="{{$eventoSpeciale->picture_alt}}"
                                 alt="{{$eventoSpeciale->picture_alt}}">
                        </div>
                    </div>
                </div>
                <!-- - texts-->
                <div class="container-fluid">
                    <div class="row">
                        <div class="col-12">
                            <div class="it-hero-text-wrapper bg-dark">
                                @if($eventoSpeciale->luogo)
                                    <span class="text-white">{{$eventoSpeciale->luogo}}</span>
                                @endif
                                <h2 class="text-white">{{$eventoSpeciale->titolo_it}}</h2>
                                <p class="d-none d-lg-block text-white">{{$eventoSpeciale->sottotitolo_it}}</p>
                                @if ($eventoSpeciale->data)
                                    @php
                                        $date = \Carbon\Carbon::createFromFormat("Y-m-d",$eventoSpeciale->data)->locale('it_IT');
                                    @endphp
                                    <div class="text-white">
                                        {{ucfirst($date->dayName)}} {{$date->day}} {{ucfirst($date->monthName)}} {{$date->year}}
                                    </div>
                                @endif
                                <div class="it-btn-container">
                                    <a class="btn btn-sm btn-secondary" href="/dettaglio-evento/{{$evento->id}}">
                                        Scopri l'evento
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
    @endif-->

@stop
