{{-- Azioni candidatura per una iniziativa (area personale). Variabili: $iniziativa, $ruolo, $candidature. --}}
@php
    $candidature = $candidature ?? $iniziativa->authcandidature;
@endphp

@if ($ruolo == 'Studente')
    @php
        $candidatura = $candidature->first();
    @endphp
    <div class="candidatura-actions-stack">
        @if ($candidatura)
            @if ($candidatura->status == \App\Enums\CandidatoStatuses::BOZZA->value)
                @if ($candidatura->user_id == \Illuminate\Support\Facades\Auth::id())
                    <div class="candidatura-action-item position-relative">
                        <a class="btn btn-outline-primary w-100 candidatura-action-btn" href="/candidatura/edit/{{ $candidatura->getKey() }}">
                            <span class="candidatura-action-badge">
                                <span class="badge rounded-pill bg-primary">Bozza</span>
                            </span>
                            Gestisci la candidatura
                        </a>
                        <form class="cancella-candidatura-form"
                              id="form-cancella-{{ $candidatura->getKey() }}"
                              method="POST">
                            @csrf
                            <input type="hidden" name="candidatura-delete" value="{{ $candidatura->getKey() }}"/>
                            <button type="button"
                                    class="btn btn-outline-danger btn-xs btn-icon btn-me delete-candidatura candidatura-action-remove"
                                    data-candidatura="{{ $candidatura->getKey() }}">
                                Rimuovi
                                <svg class="icon icon-danger" data-candidatura="{{ $candidatura->getKey() }}" aria-hidden="true">
                                    <use href="{{ Theme::url('svg/sprites.svg') }}#it-delete"></use>
                                </svg>
                            </button>
                        </form>
                    </div>
                @else
                    <p class="small mb-0">
                        <strong>Il referente della tua scuola sta gestendo la tua candidatura: la potrai visualizzare una volta inviata.</strong>
                    </p>
                @endif
            @else
                <div class="candidatura-action-item position-relative">
                    <a class="btn btn-outline-primary w-100 candidatura-action-btn" href="/candidatura/view/{{ $candidatura->getKey() }}">
                        <span class="candidatura-action-badge">
                            <span class="badge rounded-pill"
                                  style="color:{{ \App\Enums\CandidatoStatuses::getColor($candidatura->status) ?: '' }}">
                                {{ \App\Enums\CandidatoStatuses::optionLabel($candidatura->status) }}
                            </span>
                        </span>
                        Vedi la candidatura
                    </a>
                </div>
            @endif
        @else
            <a class="btn btn-outline-primary w-100 candidatura-action-btn" href="/candidatura/{{ $iniziativa->getKey() }}/new">
                Inizia la candidatura
            </a>
        @endif
    </div>
@elseif ($ruolo == 'Scuola')
    <div class="candidatura-actions-stack">
        @foreach ($candidature as $candidatura)
            <div class="candidatura-action-item position-relative">
                @if ($candidatura->status == \App\Enums\CandidatoStatuses::BOZZA->value)
                    <a class="btn btn-outline-primary w-100 candidatura-action-btn" href="/candidatura/edit/{{ $candidatura->getKey() }}">
                        <span class="candidatura-action-badge">
                            <span class="badge rounded-pill bg-primary">Bozza</span>
                        </span>
                        {{ $candidatura->fename }}
                    </a>
                    <form class="cancella-candidatura-form"
                          id="form-cancella-{{ $candidatura->getKey() }}"
                          method="POST">
                        @csrf
                        <input type="hidden" name="candidatura-delete" value="{{ $candidatura->getKey() }}"/>
                        <button type="button"
                                class="btn btn-outline-danger btn-xs btn-icon btn-me delete-candidatura candidatura-action-remove"
                                data-candidatura="{{ $candidatura->getKey() }}">
                            Rimuovi
                            <svg class="icon icon-danger" data-candidatura="{{ $candidatura->getKey() }}" aria-hidden="true">
                                <use href="{{ Theme::url('svg/sprites.svg') }}#it-delete"></use>
                            </svg>
                        </button>
                    </form>
                @else
                    <a class="btn btn-outline-primary w-100 candidatura-action-btn" href="/candidatura/view/{{ $candidatura->getKey() }}">
                        <span class="candidatura-action-badge">
                            <span class="badge rounded-pill {{ $candidatura->status == 'inviata' ? 'bg-primary' : ($candidatura->status == 'approvata' ? 'bg-success' : 'bg-danger') }}">
                                {{ \App\Enums\CandidatoStatuses::optionLabel($candidatura->status) }}
                            </span>
                        </span>
                        {{ $candidatura->fename }}
                    </a>
                @endif
            </div>
        @endforeach
        @if (is_null($iniziativa->max_candidature_scuola) || $candidature->count() < $iniziativa->max_candidature_scuola)
            <a class="btn btn-outline-success w-100 candidatura-action-btn candidatura-action-new" href="/candidatura/{{ $iniziativa->getKey() }}/new">
                Nuova candidatura
            </a>
        @endif
    </div>
@endif
