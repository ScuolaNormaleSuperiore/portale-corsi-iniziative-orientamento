<div class="it-access-top-wrapper">
    @if (auth()->user())
        <div class="nav-item dropdown">
            <button type="button" class="nav-link dropdown-toggle btn btn-primary btn-sm btn-full btn-icon" data-bs-toggle="dropdown" aria-expanded="false" aria-haspopup="true" data-focus-mouse="false">
                <span class="visually-hidden">Utente collegato:</span>
                <span class="rounded-icon">
                    <svg class="icon icon-white" aria-hidden="true">
                        <use href="{{ Theme::url('svg/sprites.svg') }}#it-user"></use>
                    </svg>
                </span>
                <span class="d-none d-lg-inline text-uppercase">{{ auth()->user()->fename }}</span>
                <span class="d-lg-none">Account</span>
                <svg class="icon icon-white" aria-hidden="true">
                    <use href="{{ Theme::url('svg/sprites.svg') }}#it-expand"></use>
                </svg>
            </button>
            <div class="dropdown-menu">
                <div class="row">
                    <div class="col-12">
                        <div class="link-list-wrapper">
                            <ul class="link-list">
                                @if (auth_is_admin())
                                    <li>
                                        <a class="dropdown-item list-item" href="/dashboard#">
                                            <span class="rounded-icon">
                                                <svg class="icon icon-primary" aria-hidden="true">
                                                    <use href="{{ Theme::url('svg/sprites.svg') }}#it-key"></use>
                                                </svg>
                                            </span>
                                            <span>Area riservata</span>
                                        </a>
                                    </li>
                                @endif
                                @if (in_array($ruolo ?? '', ['Studente', 'Scuola'], true))
                                    <li>
                                        <a class="dropdown-item list-item" href="{{ route('candidature') }}">
                                            <span class="rounded-icon">
                                                <svg class="icon icon-primary" aria-hidden="true">
                                                    <use href="{{ Theme::url('svg/sprites.svg') }}#it-file"></use>
                                                </svg>
                                            </span>
                                            <span>Gestisci candidature</span>
                                        </a>
                                    </li>
                                @endif
                                <li>
                                    <a class="dropdown-item list-item" href="/logout">
                                        <span class="rounded-icon">
                                            <svg class="icon icon-primary" aria-hidden="true">
                                                <use href="{{ Theme::url('svg/sprites.svg') }}#it-logout"></use>
                                                </svg>
                                        </span>
                                        <span>Esci</span>
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    @else
        <a class="btn btn-primary btn-sm btn-full" href="/login">
            <svg class="icon icon-white" aria-hidden="true">
                <use href="{{ Theme::url('svg/sprites.svg') }}#it-user"></use>
            </svg>
            <span class="d-none d-lg-inline">Accedi all'area personale</span>
            <span class="d-lg-none">Accedi</span>
        </a>
    @endif
</div>
