{{--
    Filtri archivio iniziative (layout_2026_10_07 / attivita.html).
    Variabili: $action, $query, $category, $order, $categories (id => label).
--}}
<section class="archive-filters mb-5" aria-label="Filtri di ricerca">
    <form
        class="row g-4 align-items-end iniziativa-filter-form"
        action="{{ $action ?? '/archivio-iniziative' }}"
        method="get"
    >
        <div class="col-12 col-md-4">
            <div class="form-group">
                <label class="active" for="iniziativa-q">Cerca per parola chiave</label>
                <input
                    type="search"
                    class="form-control"
                    id="iniziativa-q"
                    name="q"
                    value="{{ $query ?? '' }}"
                >
            </div>
        </div>
        <div class="col-12 col-md-4">
            <div class="select-wrapper">
                <label for="iniziativa-categoria">Modalità</label>
                <select name="categoria" id="iniziativa-categoria">
                    <option value="">Tutte le modalità</option>
                    @foreach ($categories ?? [] as $id => $label)
                        <option value="{{ $id }}" @selected(($category ?? '') == $id)>{{ $label }}</option>
                    @endforeach
                </select>
            </div>
        </div>
        <div class="col-12 col-md-4">
            <div class="select-wrapper">
                <label for="iniziativa-ordine">Ordina per</label>
                <select name="ordine" id="iniziativa-ordine">
                    <option value="data_chiusura" @selected(($order ?? 'data_chiusura') === 'data_chiusura')>Termine candidature</option>
                    <option value="titolo" @selected(($order ?? '') === 'titolo')>Titolo A–Z</option>
                </select>
            </div>
        </div>
        <div class="col-12 iniziativa-filter-actions">
            <div class="actions">
                <button class="btn btn-primary" type="submit">Applica filtri</button>
                <a class="btn btn-link" href="{{ $action ?? '/archivio-iniziative' }}">Rimuovi filtri</a>
            </div>
        </div>
    </form>
</section>
