@extends('layouts.app')
@section('content-body')

    <div class="container-fluid px-0 mb-5">

{{--        @include('sections.breadcrumbs-standard')--}}
{{--        <div class="container">--}}

            {{-- Pagina La Normale (layout 2026). Variabile: $paginaLaNormale (App\Models\PaginaLaNormale). --}}
            @if (! empty($paginaLaNormale) && $paginaLaNormale->attivo)
                @php
                    $pagina = $paginaLaNormale;
                    $stats = $pagina->statistiche->map(fn ($item) => [
                        'label' => $item->etichetta_it,
                        'value' => $item->valore,
                    ])->all();
                @endphp

                @include('sns2026.partials.hero-school', [
                    'title' => $pagina->titolo_it,
                    'lead' => $pagina->sottotitolo_it,
                    'image' => $pagina->getFotoUrl('Hero') ?? Theme::url('assets/logo_sns.png'),
                    'imageAlt' => $pagina->getFotoAlt('Hero', $pagina->titolo_it),
                ])

                @include('sns2026.partials.school-metadata', ['stats' => $stats])

                <section class="section" id="studiare">
                    <div class="container">
                        <div class="row">
                            <div class="col-12 col-lg-8 prose">
                                {!! $pagina->intro_it !!}
                            </div>
                        </div>
                    </div>
                </section>

                @foreach ($pagina->sezioni()->where('codice','Sezione 1')->get() as $sezione)
                    @include('sns2026.partials.sezione-feature', compact('sezione', 'pagina'))
                @endforeach

                <section class="section section-tinted" id="ambiti">
                    <div class="container">
                        <div class="section-head">
                            <div>
                                @if ($pagina->aree_titolo_it)
                                    <h2>{{ $pagina->aree_titolo_it }}</h2>
                                @endif
                                @if ($pagina->aree_sottotitolo_it)
                                    <p>{{ $pagina->aree_sottotitolo_it }}</p>
                                @endif
                            </div>
                        </div>
                        <div class="row g-4">
                            @foreach ($pagina->aree as $area)
                                <div class="col-12 col-md-4">
                                    @include('sns2026.partials.discipline-card', [
                                        'title' => $area->titolo_it,
                                        'text' => $area->testo_it,
                                    ])
                                </div>
                            @endforeach
                        </div>
                    </div>
                </section>

            @foreach ($pagina->sezioni()->where('codice','Sezione 2')->get() as $sezione)
                @include('sns2026.partials.sezione-feature', compact('sezione', 'pagina'))
            @endforeach

            <section class="section section-tinted">
                    <div class="container">
                        <div class="section-head">
                            <div>
                                @if ($pagina->cta_titolo_it)
                                    <h2>{{ $pagina->cta_titolo_it }}</h2>
                                @endif
                                @if ($pagina->cta_testo_it)
                                    <p>{{ $pagina->cta_testo_it }}</p>
                                @endif
                            </div>
                        </div>
                        <div class="actions">
                            @if ($pagina->cta_primario_link && $pagina->cta_primario_testo)
                                <a class="btn btn-primary"
                                   href="{{ $pagina->cta_primario_link }}">{{ $pagina->cta_primario_testo }}</a>
                            @endif
                            @if ($pagina->cta_secondario_link && $pagina->cta_secondario_testo)
                                <a class="btn btn-outline-primary"
                                   href="{{ $pagina->cta_secondario_link }}">{{ $pagina->cta_secondario_testo }}</a>
                            @endif
                        </div>
                    </div>
                </section>

                @foreach ($pagina->sezioni()->where('codice','Sezione 3')->get() as $sezione)
                    @include('sns2026.partials.sezione-feature', compact('sezione', 'pagina'))
                @endforeach


            @endif

        </div>
{{--    </div>--}}

@stop
