{{-- Indice laterale dettaglio corso. Variabili: $corso, $navleft (opz.). --}}
@php
    $allegati = \Illuminate\Support\Arr::get($navleft ?? [], 'allegati', $corso->attachments ?? collect());
@endphp
@if ($allegati->isNotEmpty())
    <aside class="toc col-12 col-lg-3">
        <p>Allegati</p>
        @foreach ($allegati as $allegato)
            <a class="toc-link-download" href="/{{ $allegato->getUrl() }}">
                <svg class="icon icon-sm" aria-hidden="true">
                    <use href="{{ Theme::url('svg/sprites.svg') }}#it-download"></use>
                </svg>
                <span>{{ $allegato->nome }}</span>
            </a>
        @endforeach
    </aside>
@endif