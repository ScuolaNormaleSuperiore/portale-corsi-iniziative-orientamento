{{-- Intestazione pagina interna (layout_2026_10_07). Variabili: $title, $lead (opz.), $kicker (opz.), $breadcrumbs. --}}
<div class="page-banner">
    <div class="container">
        <nav aria-label="Percorso di navigazione">
            <ol class="breadcrumb">
                @foreach ($breadcrumbs as $bTitle => $bLink)
                    <li @class(['breadcrumb-item', 'active' => $loop->last]) @if ($loop->last) aria-current="page" @endif>
                        @if (! $loop->last && $bLink !== '#')
                            <a href="{{ $bLink }}">{{ $bTitle }}</a>
                        @else
                            {{ $bTitle }}
                        @endif
                    </li>
                @endforeach
            </ol>
        </nav>
        <div class="page-heading">
            @if (! empty($kicker))
                <span class="eyebrow">{{ $kicker }}</span>
            @endif
            <h1>{{ $title }}</h1>
            @if (! empty($lead))
                <p class="lead">{{ $lead }}</p>
            @endif
        </div>
    </div>
</div>
