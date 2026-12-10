@extends('layouts.app')
@section('content-body')

    <div class="container-fluid px-0">
        @include('sns2026.partials.page-banner', [
            'title' => 'Tutor ' . $classe->nome_it,
            'lead' => $pageLead,
            'kicker' => 'Tutor per ambito',
            'breadcrumbs' => $breadcrumbs,
        ])

        <div class="container page-content">
            @include('sns2026.partials.tutor-filter-form', [
                'action' => '/sportello-studenti/' . $classe->slug_it,
                'query' => $query,
            ])

            <p role="status" class="tutor-results-count">
                <strong>{{ $studenti->count() }}</strong> tutor
            </p>

            @if ($studenti->count() > 0)
                <div class="row g-4 tutor-grid">
                    @foreach ($studenti as $studente)
                        <div class="col-12 col-md-6">
                            @include('sns2026.partials.tutor-card', compact('studente'))
                        </div>
                    @endforeach
                </div>
            @else
                <p>Nessun tutor corrisponde ai criteri selezionati.</p>
            @endif
        </div>
    </div>

@stop
