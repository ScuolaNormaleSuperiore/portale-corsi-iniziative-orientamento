<div class="it-header-navbar-wrapper theme-light-desk">
    <div class="container">
        <div class="row">
            <div class="col-12">
                <nav class="navbar navbar-expand-lg has-megamenu" aria-label="Navigazione principale">
                    <button
                        class="custom-navbar-toggler"
                        id="menu-toggle"
                        type="button"
                        aria-controls="main-nav"
                        aria-expanded="false"
                        aria-label="Apri menu"
                        data-bs-toggle="navbarcollapsible"
                        data-bs-target="#main-nav"
                    >
                        <svg class="icon" aria-hidden="true">
                            <use href="{{ Theme::url('svg/sprites.svg') }}#it-burger"></use>
                        </svg>
                    </button>
                    <div class="navbar-collapsable" id="main-nav" tabindex="-1">
                        <div class="close-div">
                            <button class="btn close-menu" type="button">
                                <span class="visually-hidden">Chiudi menu</span>
                                <svg class="icon" aria-hidden="true">
                                    <use href="{{ Theme::url('svg/sprites.svg') }}#it-close-big"></use>
                                </svg>
                            </button>
                        </div>
                        <div class="menu-wrapper">
                            <div class="sns-mobile-menu-intro"></div>
                            @include('sns2026.partials.nav-menu')
                            <div class="sns-mobile-menu-extras"></div>
                        </div>
                    </div>
                </nav>
            </div>
        </div>
    </div>
</div>
