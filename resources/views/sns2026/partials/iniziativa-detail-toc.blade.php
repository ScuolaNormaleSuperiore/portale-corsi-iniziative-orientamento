{{-- Indice laterale dettaglio iniziativa. Variabile: $iniziativa (Iniziativa). --}}
<aside class="toc col-12 col-lg-3">
    <p>In questa pagina</p>
    <a href="#informazioni-generali">Informazioni generali</a>
    @if ($iniziativa->corsi->isNotEmpty())
        <a href="#iniziativa-corsi">I corsi</a>
    @endif
</aside>
