{{-- Indice laterale dettaglio iniziativa. Variabile: $iniziativa (Iniziativa). --}}
<aside class="toc col-12 col-lg-3">
    <p>In questa pagina</p>
    <a href="#informazioni-generali">Informazioni generali</a>
    @foreach ($iniziativa->corsi as $corso)
        <a href="#corso-{{ $corso->id }}">{{ $corso->titolo }}</a>
    @endforeach
</aside>
