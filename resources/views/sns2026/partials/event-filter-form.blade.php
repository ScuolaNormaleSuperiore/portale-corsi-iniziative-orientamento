{{--
    Filtri archivio eventi (layout_2026_10_07 / calendario.html).
    Variabili: $action, $month, $period, $months (value => label).
--}}
<section class="archive-filters mb-5" aria-label="Filtri calendario">
    <form
        class="row g-4 align-items-end event-filter-form"
        action="{{ $action ?? '/archivio-eventi' }}"
        method="get"
    >
        <div class="col-12 col-md-6">
            <div class="select-wrapper">
                <label for="event-mese">Mese</label>
                <select name="mese" id="event-mese">
                    @foreach ($months ?? [] as $value => $label)
                        <option value="{{ $value }}" @selected(($month ?? '') === $value)>{{ $label }}</option>
                    @endforeach
                </select>
            </div>
        </div>
        <div class="col-12 col-md-6">
            <div class="select-wrapper">
                <label for="event-periodo">Mostra</label>
                <select name="periodo" id="event-periodo">
                    <option value="tutti" @selected(($period ?? 'tutti') === 'tutti')>Tutti gli appuntamenti</option>
                    <option value="futuri" @selected(($period ?? '') === 'futuri')>Da oggi in avanti</option>
                </select>
            </div>
        </div>
        <div class="col-12 event-filter-actions">
            <div class="actions">
                <button class="btn btn-primary" type="submit">Aggiorna calendario</button>
                <a class="btn btn-link" href="{{ $action ?? '/archivio-eventi' }}">Rimuovi filtri</a>
            </div>
        </div>
    </form>
</section>
