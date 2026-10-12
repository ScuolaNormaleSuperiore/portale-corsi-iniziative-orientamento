{{-- Sposta burger, social, accesso e link istituzionale nel pannello mobile (come nel prototipo 2026). --}}
<script>
(function () {
    'use strict';

    const header = document.querySelector('.it-header-wrapper');
    const menu = document.querySelector('#main-nav .menu-wrapper');
    const mainNav = document.getElementById('main-nav');
    const menuToggle = document.getElementById('menu-toggle');

    if (!header || !menu || !mainNav || !menuToggle) {
        return;
    }

    const intro = menu.querySelector('.sns-mobile-menu-intro');
    const extras = menu.querySelector('.sns-mobile-menu-extras');

    if (!intro || !extras) {
        return;
    }

    const moves = [
        [menuToggle, header.querySelector('.it-header-center-content-wrapper')],
        [header.querySelector('.it-right-zone'), extras],
        [header.querySelector('.it-access-top-wrapper'), extras],
        [header.querySelector('.it-header-slim-wrapper .navbar-brand'), extras],
    ]
        .filter(([element, target]) => element && target)
        .map(([element, target]) => {
            const anchor = document.createComment('desktop-header-position');
            element.before(anchor);
            return { element, target, anchor };
        });

    const menuBrand = header.querySelector('.it-brand-text')?.cloneNode(true);
    if (menuBrand) {
        intro.replaceChildren(menuBrand);
    }

    const breakpoint = window.matchMedia('(max-width: 991px)');

    function arrangeHeader() {
        if (!breakpoint.matches && mainNav.classList.contains('expanded')) {
            window.bootstrap?.NavBarCollapsible
                ?.getInstance(mainNav)
                ?.hide();
        }

        moves.forEach(({ element, target, anchor }) => {
            if (breakpoint.matches) {
                target.append(element);
            } else {
                anchor.after(element);
            }
        });
    }

    function syncToggleAria(expanded) {
        menuToggle.setAttribute('aria-expanded', expanded ? 'true' : 'false');
        menuToggle.setAttribute('aria-label', expanded ? 'Chiudi menu' : 'Apri menu');
    }

    mainNav.addEventListener('show.bs.navbarcollapsible', () => syncToggleAria(true));
    mainNav.addEventListener('hidden.bs.navbarcollapsible', () => syncToggleAria(false));

    arrangeHeader();
    breakpoint.addEventListener('change', arrangeHeader);
})();
</script>
