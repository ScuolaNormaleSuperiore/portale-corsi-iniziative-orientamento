{{-- Statistiche sotto l'hero La Normale (layout_2026_10_07). Variabile: $stats (array label/value). --}}
@if (! empty($stats))
    <div class="school-page-header school-page-metadata">
        <div class="container">
            <dl class="school-stats">
                @foreach ($stats as $stat)
                    <div>
                        <dt>{{ $stat['label'] }}</dt>
                        <dd>{{ $stat['value'] }}</dd>
                    </div>
                @endforeach
            </dl>
        </div>
    </div>
@endif
