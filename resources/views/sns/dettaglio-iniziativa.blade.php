@extends('layouts.app')
@section('content-body')

    <div class="container-fluid px-0">
        @include('sns2026.partials.page-banner', [
            'title' => $iniziativa->titolo,
            'lead' => $pageLead,
            'breadcrumbs' => $breadcrumbs,
        ])

        <div class="container page-content">
            {{-- Contenuti dettaglio iniziativa: da implementare --}}
        </div>
    </div>

@stop
