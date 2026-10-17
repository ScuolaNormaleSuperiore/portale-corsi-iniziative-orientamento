@extends('layouts.app')
@section('content-body')

    <div class="container-fluid px-0">
        @include('sns2026.partials.page-banner', [
            'title' => 'Video',
            'lead' => $pageLead,
            'breadcrumbs' => $breadcrumbs,
        ])

        <div class="container page-content">
            @if ($featured)
                @include('sns2026.partials.video-showcase', [
                    'featured' => $featured,
                    'previews' => $previews,
                ])
            @endif

            <section class="archive-listing video-complete-list" id="tutti-i-video" aria-labelledby="all-videos-title">
                <h2 id="all-videos-title">Tutti i video</h2>

                @include('sns2026.partials.video-filter-form', [
                    'action' => '/archivio-video#tutti-i-video',
                    'query' => $filter,
                    'category' => $categoriaSelected,
                    'categories' => $categorie,
                ])

                <div>
                    <p role="status">
                        <strong>{{ $items->total() }}</strong> video trovati
                    </p>

                    @if ($items->count() > 0)
                        <div class="row g-4 archive-video-grid">
                            @foreach ($items as $item)
                                <div class="col-12 col-md-6">
                                    @include('sns2026.partials.video-card', [
                                        'video' => $item,
                                        'details' => true,
                                    ])
                                </div>
                            @endforeach
                        </div>

                        <div class="row my-4">
                            @include('sections.pagination')
                        </div>
                    @else
                        <p>Nessun video corrisponde ai criteri di ricerca.</p>
                    @endif
                </div>
            </section>
        </div>
    </div>

@stop
