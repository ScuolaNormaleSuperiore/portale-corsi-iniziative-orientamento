{!!  Theme::js('js/bootstrap-italia.bundle.min.js') !!}
{!!  Theme::js('js/axios.min.js') !!}
{!!  Theme::js('js/cookieconsent.umd.js') !!}

<script>

    {{--let newsletterAdded = "{{request()->get('newsletterconfirmed')}}";--}}

    {{--document.addEventListener("DOMContentLoaded", function() {--}}
    {{--    // if (parseInt(newsletterAdded) === 1) {--}}
    {{--        triggerNotification('not-newsletter-success-doi');--}}
    {{--    // }--}}
    {{--});--}}

    function initCorsoDescriptionPanels() {
        var collapsedHeight = 480;

        document.querySelectorAll('[data-corso-description-panel]').forEach(function (panel) {
            var content = panel.querySelector('.corso-card-description');
            var toggle = panel.querySelector('.corso-card-description-toggle');
            if (!content || !toggle) {
                return;
            }

            var expandLabel = toggle.querySelector('[data-label-expand]');
            var collapseLabel = toggle.querySelector('[data-label-collapse]');

            function setCollapsed(collapsed) {
                content.classList.toggle('is-collapsed', collapsed);
                content.classList.toggle('is-expanded', !collapsed);
                if (expandLabel) {
                    expandLabel.hidden = !collapsed;
                }
                if (collapseLabel) {
                    collapseLabel.hidden = collapsed;
                }
                toggle.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
            }

            function syncToggle() {
                content.classList.remove('is-collapsed', 'is-expanded');
                var overflows = content.scrollHeight > collapsedHeight + 4;

                if (!overflows) {
                    toggle.hidden = true;
                    return;
                }

                toggle.hidden = false;
                setCollapsed(true);
            }

            toggle.addEventListener('click', function () {
                setCollapsed(!content.classList.contains('is-collapsed'));
            });

            syncToggle();
        });
    }

    window.addEventListener('load', function () {
        initCorsoDescriptionPanels();

        document.querySelectorAll('.newsletter-page-form')
            .forEach(function (form) {
                form.addEventListener('submit', function (e) {
                    e.preventDefault();
                    if (!form.checkValidity()) {
                        form.reportValidity();
                        return;
                    }
                    var input = form.querySelector('input[type=email]');
                    newsletterIn(input.value, form);
                });
            });

        // const myToastEl = document.querySelector('#not-newsletter-error')
        // console.log("NOT:::",myToastEl);
        // myToastEl.addEventListener('hidden.bs.notification', () => {
        //     alert('herenot');
        //     // do something...
        // })

        if (typeof bootstrap !== 'undefined' && !bootstrap.cookies) {
            bootstrap.cookies = {
                rememberChoice: function (service, remember) {
                    var preferences = JSON.parse(localStorage.getItem('bs-ck3') || '{}');
                    preferences[service] = remember;
                    localStorage.setItem('bs-ck3', JSON.stringify(preferences));
                },
                isChoiceRemembered: function (service) {
                    var preferences = JSON.parse(localStorage.getItem('bs-ck3') || '{}');
                    return preferences[service] || false;
                },
                clearAllRememberedChoices: function () {
                    localStorage.removeItem('bs-ck3');
                },
            };
        }

        CookieConsent.run({

            categories: {
                necessary: {
                    enabled: true,  // this category is enabled by default
                    readOnly: true  // this category cannot be disabled
                },
                analytics: {
                    readOnly: false,
                    enabled: false,
                    services: {
                        youtube: {
                            label: 'Google Youtube',
                            onAccept: () => {
                                bootstrap.cookies?.rememberChoice('youtube.com', true);
                            },
                            onReject: () => {
                                bootstrap.cookies?.rememberChoice('youtube.com', false);
                            },
                            cookies: [
                                {
                                    name: /^(youtube)/
                                }
                            ]
                        },
                    }
                }
            },

            language: {
                default: 'en',
                translations: {
                    en: {
                        consentModal: {
                            title: '',
                            description: 'Questo sito fa uso di cookie tecnici essenziali al corretto funzionamento delle pagine web, di cookie di analisi e misurazione e di cookie di terze parti.'+
                                '<br/>Selezionando "Accetta tutti i cookie" si acconsente all\'utilizzo di tutti i cookie.'+
                            '<br/>Selezionando "Rifiuta tutti i cookie" o chiudendo il banner verranno utilizzati solo i cookie tecnici: così facendo alcune funzionalità ed alcuni contenuti potrebbero non essere disponibili.'+
            '<br/>La preferenza può essere modificata in qualsiasi momento dall\'Informativa cookie.',
                            acceptAllBtn: 'Accetta tutti',
                            acceptNecessaryBtn: 'Rifiuta tutti',
                            showPreferencesBtn: 'Personalizza i Cookie'
                        },
                        preferencesModal: {
                            title: 'Personalizza le preferenze sui cookie',
                            acceptAllBtn: 'Accetta tutti',
                            acceptNecessaryBtn: 'Rifiuta tutti',
                            savePreferencesBtn: 'Accetta la selezione attuale',
                            closeIconLabel: 'Chiudi',
                            sections: [
                                {
                                    title: 'Informazioni e preferenze sui cookie',
                                    description: 'I cookie sono piccoli file di testo che i siti web visitati inviano al device dell\'utente, dove vengono memorizzati per raccogliere informazioni attraverso il browser, per essere poi ritrasmessi agli stessi siti nelle visite successive.'+
                                        'Sono utilizzati essenzialmente per misurare e migliorare la qualità dei siti attraverso l\'analisi del comportamento dei visitatori.',
                                },
                                {
                                    title: 'Cookie strettamente necessari',
                                    description: 'Questi cookies sono essenziali per il corretto funzionamento del portale e non possono essere disabilitati.',

                                    //this field will generate a toggle linked to the 'necessary' category
                                    linkedCategory: 'necessary'
                                },
                                {
                                    title: 'Cookie facoltativi',
                                    description: 'Questi cookie di terze parti collezionano dati riguardo al tuo utilizzo del portale. Tutti i dati sono anonimizzati e non possono essere usati per identificarti.',
                                    linkedCategory: 'analytics'
                                },
                                {
                                    title: 'Ulteriori informazioni',
                                    description: 'Per ogni ulteriore infomrazione riguardo alle nostre cookie e privacy policy fai riferimento alla nostra <a href="/pagina/privacy-policy">pagina dedicata</a>.'
                                }
                            ]
                        }
                    }
                }
            }
        });
    })


    function showNewsletterFeedback(variant, title, message) {
        var result = document.getElementById('newsletter-result');
        if (!result) {
            return;
        }

        result.replaceChildren();
        var alert = document.createElement('div');
        alert.className = 'alert alert-' + variant;
        alert.setAttribute('role', 'alert');

        var heading = document.createElement('h2');
        heading.className = 'h5';
        heading.textContent = title;

        var paragraph = document.createElement('p');
        paragraph.className = 'mb-0';
        paragraph.textContent = message;

        alert.append(heading, paragraph);
        result.append(alert);
        alert.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    function newsletterIn(email, form) {
        axios.post('/api/newsletter/add', {
            email: email,
        })
            .then(function () {
                if (form) {
                    form.hidden = true;
                }
                showNewsletterFeedback(
                    'success',
                    'Conferma inserimento newsletter',
                    'Hai ricevuto una email per confermare la tua iscrizione alla nostra newsletter.'
                );
            })
            .catch(function (error) {
                var data = error.response && error.response.data;
                var msg = "Ci sono stati dei problemi con l'inserimento della tua email.";
                if (data && data.msg) {
                    msg = data.msg;
                }
                showNewsletterFeedback('danger', 'Inserimento newsletter', msg);
            });
    }
</script>

<style>

#cc-main {
/** Change font **/
--cc-font-family: "Titillium Web";

/** Change button primary color to black **/
--cc-btn-primary-bg: #005a74;
--cc-btn-primary-border-color: #005a74;
--cc-btn-primary-hover-bg: rgba(0, 90, 115, 0.85);
--cc-btn-primary-hover-border-color: rgba(0, 90, 115, 0.85);

/** Also make toggles the same color as the button **/
--cc-toggle-on-bg: var(--cc-btn-primary-bg);

/** Make the buttons a bit rounder **/
--cc-btn-border-radius: 10px;
}
</style>

<script>
    var _paq = window._paq = window._paq || [];
    /* tracker methods like "setCustomDimension" should be called before "trackPageView" */
    _paq.push(['trackPageView']);
    _paq.push(['enableLinkTracking']);
    (function() {
        var u="https://ingestion.webanalytics.italia.it/";
        _paq.push(['setTrackerUrl', u+'matomo.php']);
        _paq.push(['setSiteId', '41424']);
        var d=document, g=d.createElement('script'), s=d.getElementsByTagName('script')[0];
        g.async=true; g.src=u+'matomo.js'; s.parentNode.insertBefore(g,s);
    })();
</script>
<!-- End Matomo Code -->

@yield('extra-scripts')
