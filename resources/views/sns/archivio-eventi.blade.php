@extends('layouts.app')
@section('content-body')

    <div class="container-fluid px-0">
        @include('sns2026.partials.page-banner', [
            'title' => 'Eventi in calendario',
            'lead' => $pageLead,
            'breadcrumbs' => $breadcrumbs,
        ])

        <div class="container page-content">
            @include('sns2026.partials.event-filter-form', [
                'action' => '/archivio-eventi',
                'month' => $meseSelected,
                'period' => $periodoSelected,
                'months' => $mesi,
            ])

            <div class="section-head mt-5">
                <p class="event-results-count" role="status">
                    <strong>{{ $items->total() }}</strong> appuntamenti
                </p>
                <span class="small muted">Orari locali · Italia</span>
            </div>

            @if ($items->count() > 0)
                <ul class="row g-4 it-card-list event-grid">
                    @foreach ($items as $item)
                        @include('sns2026.partials.event-card', ['evento' => $item])
                    @endforeach
                </ul>

                <div class="row my-4 results-pagination">
                    @include('sections.pagination')
                </div>
            @else
                <p>Nessun appuntamento corrisponde ai criteri selezionati.</p>
            @endif
        </div>
    </div>

@stop
