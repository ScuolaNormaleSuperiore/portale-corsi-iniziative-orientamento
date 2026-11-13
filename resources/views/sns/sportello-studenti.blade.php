@extends('layouts.app')
@section('content-body')

    <div class="container-fluid px-0">
        @include('sns2026.partials.page-banner', [
            'title' => 'Sportello da studente a studente',
            'kicker' => 'Per saperne di più',
            'breadcrumbs' => $breadcrumbs,
        ])

        <div class="container page-content">
            <div class="prose">
                {!! $descrizione->testo_it !!}
            </div>

            @if (! empty($classiCards))
                <div class="row g-4 mt-5">
                    @foreach ($classiCards as $card)
                        <div class="col-12 col-md-4">
                            @include('sns2026.partials.discipline-card', [
                                'title' => $card['title'],
                                'text' => $card['text'],
                                'url' => $card['url'],
                                'tutors' => $card['tutors'],
                            ])
                        </div>
                    @endforeach
                </div>
            @endif
        </div>

        @include('sns2026.partials.floating-chat', [
            'config' => $chatConfig
        ])
    </div>

@stop
