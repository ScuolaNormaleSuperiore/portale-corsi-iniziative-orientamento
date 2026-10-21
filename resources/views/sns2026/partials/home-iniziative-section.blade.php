{{--
    Sezione attività homepage (layout_2026_10_07 / index.html#attivita).
    Variabili: $iniziative, $categorie, $categoriaSelected, $soloAperte, $conteggiCategorie, $conteggioTotale.
--}}
@if ($conteggioTotale > 0)
    <section class="section section-tinted" id="attivita">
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

            @php
                $homeFilterUrl = function (?int $categoriaId = null, ?bool $soloAperteFilter = null) use ($soloAperte) {
                    $params = array_filter([
                        'categoria' => $categoriaId ?: null,
                        'aperte' => ($soloAperteFilter ?? $soloAperte) ? 'yes' : null,
                    ], fn ($value) => $value !== null && $value !== '');

                    return url('/') . ($params ? '?' . http_build_query($params) : '') . '#attivita';
                };
            @endphp

            <form
                class="home-filter activity-filters"
                action="{{ $homeFilterUrl($categoriaSelected ?: null) }}"
                method="get"
            >
                @if ($categoriaSelected)
                    <input type="hidden" name="categoria" value="{{ $categoriaSelected }}">
                @endif

                <div class="activity-filter-toolbar">
                    <fieldset>
                        <legend class="visually-hidden">Filtra per modalità</legend>
                        <div class="home-filter-buttons">
                            <button
                                type="submit"
                                formaction="{{ $homeFilterUrl(null) }}"
                                @class([
                                    'btn btn-sm',
                                    'btn-primary' => !$categoriaSelected,
                                    'btn-outline-primary' => (bool) $categoriaSelected,
                                ])
                                aria-pressed="{{ $categoriaSelected ? 'false' : 'true' }}"
                            >
                                Tutte
                                <span class="ms-1">{{ $conteggioTotale }}</span>
                            </button>
                            @foreach ($categorie as $categoria)
                                <button
                                    type="submit"
                                    formaction="{{ $homeFilterUrl($categoria->id) }}"
                                    @class([
                                        'btn btn-sm',
                                        'btn-primary' => $categoriaSelected === $categoria->id,
                                        'btn-outline-primary' => $categoriaSelected !== $categoria->id,
                                    ])
                                    aria-pressed="{{ $categoriaSelected === $categoria->id ? 'true' : 'false' }}"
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
                                name="aperte"
                                value="yes"
                                @checked($soloAperte)
                                onchange="this.form.submit()"
                            >
                            <label for="home-aperte">Solo candidature aperte</label>
                        </div>
                    </div>
                </div>

                <div class="activity-results">
                    <p role="status" class="mb-0">
                        <strong>{{ $iniziative->count() }}</strong>
                        attività
                        @if ($categoriaSelected)
                            nella categoria selezionata
                        @else
                            di orientamento
                        @endif
                    </p>
                    @if ($categoriaSelected || $soloAperte)
                        <a class="btn btn-link btn-sm" href="{{ url('/') }}#attivita">Rimuovi filtri</a>
                    @endif
                </div>
            </form>

            @if ($iniziative->isNotEmpty())
                <div class="row g-4 activity-grid">
                    @foreach ($iniziative as $iniziativa)
                        @include('sns2026.partials.iniziativa-card', ['iniziativa' => $iniziativa])
                    @endforeach
                </div>
            @else
                <p class="mt-4 mb-0">Nessuna attività corrisponde ai criteri selezionati.</p>
            @endif
        </div>
    </section>
@endif
