{{-- Filtro elenco tutor (layout_2026_10_07 / tutor.html). Variabili: $action, $query (opz.). --}}
<form action="{{ $action }}" method="get" class="mb-5 tutor-filter-form">
    <div class="form-group">
        <label class="active" for="tutor-q">Cerca per disciplina o nome</label>
        <input
            class="form-control"
            id="tutor-q"
            name="q"
            type="search"
            value="{{ $query ?? '' }}"
        >
    </div>

    <div class="visually-hidden" aria-hidden="true">
        <div class="form-check check-row">
            <input type="checkbox" id="disponibili" name="disponibili" value="yes">
            <label for="disponibili">Disponibili online ora</label>
        </div>
    </div>

    <div class="actions mt-4">
        <button class="btn btn-primary" type="submit">Cerca tutor</button>
        <a class="btn btn-link" href="{{ $action }}">Mostra tutti</a>
    </div>
</form>
