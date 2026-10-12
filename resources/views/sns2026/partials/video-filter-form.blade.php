{{--
    Filtri archivio video (layout_2026_10_07).
    Variabili: $action, $query, $category, $categories (id => label).
--}}
<section class="archive-filters mb-5" aria-label="Filtri di ricerca">
    <form
        class="row g-4 align-items-end video-filter-form"
        action="{{ $action ?? '/archivio-video#tutti-i-video' }}"
        method="get"
    >
        <div class="col-12 col-md-6 col-lg-4">
            <div class="form-group">
                <label for="video-q">Parola chiave</label>
                <input
                    type="search"
                    class="form-control"
                    id="video-q"
                    name="q"
                    value="{{ $query ?? '' }}"
                >
            </div>
        </div>
        <div class="col-12 col-md-6 col-lg-4">
            <div class="select-wrapper">
                <label for="video-categoria">Categoria</label>
                <select name="categoria" id="video-categoria">
                    <option value="">Tutte le categorie</option>
                    @foreach ($categories ?? [] as $id => $label)
                        <option value="{{ $id }}" @selected(($category ?? '') == $id)>{{ $label }}</option>
                    @endforeach
                </select>
            </div>
        </div>
        <div class="col-12 col-lg-4">
            <div class="actions">
                <button class="btn btn-primary" type="submit">Cerca video</button>
                <a class="btn btn-link" href="{{ $action ?? '/archivio-video#tutti-i-video' }}">Rimuovi filtri</a>
            </div>
        </div>
    </form>
</section>
