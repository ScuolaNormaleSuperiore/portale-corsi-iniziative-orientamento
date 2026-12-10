@extends('layouts.app')
@section('content-body')

    <div class="container-fluid px-0">
        @include('sns2026.partials.page-banner', [
            'title' => 'Attività di orientamento',
            'lead' => $pageLead,
            'breadcrumbs' => $breadcrumbs,
        ])

        <div class="container page-content">
            @if ($descrizione->testo_it)
                <div class="prose mb-5 col-12 col-lg-8">
                    {!! $descrizione->testo_it !!}
                </div>
            @endif

            <section class="archive-listing" aria-label="Elenco attività">
                @include('sns2026.partials.iniziativa-filter-form', [
                    'action' => '/archivio-iniziative',
                    'query' => $query,
                    'category' => $categoriaSelected,
                    'order' => $ordine,
                    'categories' => $categorie,
                ])

                <div class="results-head">
                    <p role="status">
                        <strong>{{ $items->total() }}</strong> attività
                        @if ($query)
                            per “{{ $query }}”
                        @endif
                    </p>
                    <span class="small muted">Tutte le opportunità di orientamento</span>
                </div>

                @if ($items->count() > 0)
                    <div class="row g-4 activity-grid activity-archive-grid">
                        @foreach ($items as $item)
                            @include('sns2026.partials.iniziativa-card', ['iniziativa' => $item])
                        @endforeach
                    </div>

                    <div class="row my-4 results-pagination">
                        @include('sections.pagination')
                    </div>
                @else
                    <p>Nessuna attività corrisponde ai criteri selezionati.</p>
                @endif
            </section>
        </div>
    </div>

@stop
