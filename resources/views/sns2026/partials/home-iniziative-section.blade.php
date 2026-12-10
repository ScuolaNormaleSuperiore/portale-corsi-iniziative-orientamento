{{--
    Sezione attività homepage (layout_2026_10_07 / index.html#attivita).
    Variabili: $iniziative, $categorie, $conteggiCategorie, $conteggioTotale.
--}}
@if ($conteggioTotale > 0)
    <section class="section section-tinted" id="attivita" data-home-iniziative>
        <div class="container">
            <div class="section-head">
                <div>
                    <span class="eyebrow">Attività di orientamento</span>
                    <h2>Partecipa alle nostre attività</h2>
                    <p>Corsi residenziali, incontri online, progetti nelle scuole: scegli il percorso adatto al tuo anno e al tuo indirizzo di studi.</p>
                </div>
                <a class="text-link" href="/archivio-iniziative">
                    Tutte le attività
                    <svg class="icon" aria-hidden="true">
                        <use href="{{ Theme::url('svg/sprites.svg') }}#it-arrow-right"></use>
                    </svg>
                </a>
            </div>

            <div class="home-filter activity-filters">
                <div class="activity-filter-toolbar">
                    <fieldset>
                        <legend class="visually-hidden">Filtra per modalità</legend>
                        <div class="home-filter-buttons" role="group" aria-label="Filtra per modalità">
                            <button
                                type="button"
                                class="btn btn-sm home-filter-btn btn-primary is-active"
                                data-home-categoria=""
                                aria-pressed="true"
                            >
                                Tutte
                                <span class="ms-1">{{ $conteggioTotale }}</span>
                            </button>
                            @foreach ($categorie as $categoria)
                                <button
                                    type="button"
                                    class="btn btn-sm home-filter-btn btn-outline-primary"
                                    data-home-categoria="{{ $categoria->id }}"
                                    aria-pressed="false"
                                >
                                    {{ $categoria->nome }}
                                    <span class="ms-1">{{ $conteggiCategorie[$categoria->id] ?? 0 }}</span>
                                </button>
                            @endforeach
                        </div>
                    </fieldset>
                    <div class="activity-open-filter">
                        <div class="form-check">
                            <input
                                type="checkbox"
                                id="home-aperte"
                                value="yes"
                            >
                            <label for="home-aperte">Solo candidature aperte</label>
                        </div>
                    </div>
                </div>

                <div class="activity-results">
                    <p role="status" class="mb-0">
                        <strong data-home-iniziative-count>{{ $conteggioTotale }}</strong>
                        attività
                        <span data-home-iniziative-count-label>di orientamento</span>
                    </p>
                    <button
                        type="button"
                        class="btn btn-link btn-sm d-none"
                        data-home-iniziative-reset
                    >
                        Rimuovi filtri
                    </button>
                </div>
            </div>

            <div class="row g-4 activity-grid" data-home-iniziative-grid>
                @foreach ($iniziative as $iniziativa)
                    @include('sns2026.partials.iniziativa-card', ['iniziativa' => $iniziativa])
                @endforeach
            </div>

            <p class="mt-4 mb-0 d-none" data-home-iniziative-empty>
                Nessuna attività corrisponde ai criteri selezionati.
            </p>
        </div>
    </section>

    {!! Theme::js('js/home-iniziative-filters.js') !!}
@endif
