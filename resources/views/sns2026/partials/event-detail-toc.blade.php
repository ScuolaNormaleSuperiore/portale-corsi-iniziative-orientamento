{{-- Indice laterale pagina dettaglio evento. Variabili: $sezioni, $allegati. --}}
<aside class="toc col-12 col-lg-3">
    <p>Contenuto</p>
    @foreach ($sezioni as $sezione)
        @if ($sezione->nome_it)
            <a href="#{{ $loop->first ? 'programma' : 'sezione-' . $loop->index }}">
                {{ $sezione->nome_it }}
            </a>
        @endif
    @endforeach
    @if (($allegati ?? collect())->count() > 0)
        <a href="#allegati">Documenti e allegati</a>
    @endif
</aside>
