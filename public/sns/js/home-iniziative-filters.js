(function () {
    function initHomeIniziativeFilters() {
        var section = document.querySelector('[data-home-iniziative]');
        if (!section) {
            return;
        }

        var items = section.querySelectorAll('.home-iniziativa-item');
        var buttons = section.querySelectorAll('[data-home-categoria]');
        var checkbox = section.querySelector('#home-aperte');
        var countEl = section.querySelector('[data-home-iniziative-count]');
        var countLabel = section.querySelector('[data-home-iniziative-count-label]');
        var resetBtn = section.querySelector('[data-home-iniziative-reset]');
        var emptyEl = section.querySelector('[data-home-iniziative-empty]');
        var grid = section.querySelector('[data-home-iniziative-grid]');

        var categoria = '';
        var soloAperte = false;

        function setActiveButton(selectedCategoria) {
            buttons.forEach(function (btn) {
                var isActive = btn.getAttribute('data-home-categoria') === selectedCategoria;
                btn.classList.toggle('btn-primary', isActive);
                btn.classList.toggle('is-active', isActive);
                btn.classList.toggle('btn-outline-primary', !isActive);
                btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
            });
        }

        function itemMatchesCategoria(item, selectedCategoria) {
            if (!selectedCategoria) {
                return true;
            }

            var categorie = (item.getAttribute('data-categorie') || '').split(',').filter(Boolean);
            return categorie.indexOf(selectedCategoria) !== -1;
        }

        function applyFilters() {
            var visible = 0;

            items.forEach(function (item) {
                var matchCategoria = itemMatchesCategoria(item, categoria);
                var matchAperte = !soloAperte || item.getAttribute('data-aperte') === '1';
                var show = matchCategoria && matchAperte;

                item.classList.toggle('d-none', !show);
                if (show) {
                    visible += 1;
                }
            });

            if (countEl) {
                countEl.textContent = String(visible);
            }

            if (countLabel) {
                countLabel.textContent = categoria
                    ? 'nella categoria selezionata'
                    : 'di orientamento';
            }

            if (resetBtn) {
                resetBtn.classList.toggle('d-none', !categoria && !soloAperte);
            }

            if (emptyEl) {
                emptyEl.classList.toggle('d-none', visible > 0);
            }

            if (grid) {
                grid.classList.toggle('d-none', visible === 0);
            }
        }

        buttons.forEach(function (btn) {
            btn.addEventListener('click', function () {
                categoria = btn.getAttribute('data-home-categoria') || '';
                setActiveButton(categoria);
                applyFilters();
            });
        });

        if (checkbox) {
            checkbox.addEventListener('change', function () {
                soloAperte = checkbox.checked;
                applyFilters();
            });
        }

        if (resetBtn) {
            resetBtn.addEventListener('click', function () {
                categoria = '';
                soloAperte = false;

                if (checkbox) {
                    checkbox.checked = false;
                }

                setActiveButton('');
                applyFilters();
            });
        }

        setActiveButton('');
        applyFilters();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initHomeIniziativeFilters);
    } else {
        initHomeIniziativeFilters();
    }
})();
