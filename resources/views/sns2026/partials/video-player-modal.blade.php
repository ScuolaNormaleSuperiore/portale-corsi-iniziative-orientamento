{{--
    Modale unica con il video player di Bootstrap Italia e l'overlay di consenso ai cookie di YouTube.
    Si apre dai link/pulsanti con data-sns-video (vedi video-card). Va renderizzata prima del bundle
    di Bootstrap Italia: AcceptOverlay si inizializza al caricamento del bundle.
--}}
<div class="modal fade sns-video-modal" tabindex="-1" role="dialog" id="sns-video-modal" aria-labelledby="sns-video-modal-title">
    <div class="modal-dialog modal-lg modal-dialog-centered" role="document">
        <div class="modal-content">
            <div class="modal-header">
                <h2 class="modal-title h4" id="sns-video-modal-title"></h2>
                <button class="btn-close" type="button" data-bs-dismiss="modal" aria-label="Chiudi la finestra del video">
                    <svg class="icon" aria-hidden="true">
                        <use href="{{ Theme::url('svg/sprites.svg') }}#it-close"></use>
                    </svg>
                </button>
            </div>
            <div class="modal-body">
                <div class="acceptoverlayable">
                    <div class="acceptoverlay acceptoverlay-primary fade show">
                        <div class="acceptoverlay-inner">
                            <div class="acceptoverlay-icon">
                                <svg class="icon icon-xl" aria-hidden="true">
                                    <use href="{{ Theme::url('svg/sprites.svg') }}#it-video"></use>
                                </svg>
                            </div>
                            <p>
                                Accetta i cookie di YouTube per vedere il video. Puoi gestire le preferenze nella
                                <a href="/pagina/privacy-policy" class="text-white">cookie policy</a>.
                            </p>
                            <div class="acceptoverlay-buttons bg-dark">
                                <button type="button" class="btn btn-primary" data-bs-accept-from="youtube.com" id="sns-video-accept">
                                    Accetta
                                </button>
                                <div class="form-check">
                                    <input id="sns-video-remember" type="checkbox" data-bs-accept-remember>
                                    <label for="sns-video-remember">Ricorda per tutti i video</label>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div>
                        <video controls data-bs-video id="sns-video-player" class="video-js" width="854" height="480"></video>
                    </div>
                </div>
                <p class="sns-video-modal-description mt-3 mb-0" id="sns-video-modal-description" hidden></p>
            </div>
        </div>
    </div>
</div>

<script>
    (function () {
        var modalEl = document.getElementById('sns-video-modal');
        var playerEl = document.getElementById('sns-video-player');
        var acceptBtn = document.getElementById('sns-video-accept');
        var overlayEl = modalEl.querySelector('.acceptoverlay');
        var titleEl = document.getElementById('sns-video-modal-title');
        var descriptionEl = document.getElementById('sns-video-modal-description');
        var pendingUrl = null;
        var loadedUrl = null;
        var lastTrigger = null;

        function player() {
            return window.bootstrap.VideoPlayer.getOrCreateInstance(playerEl);
        }

        function load(url) {
            if (!url || url === loadedUrl) {
                return;
            }
            player().setYouTubeVideo(url);
            loadedUrl = url;
        }

        function consentGiven() {
            return !overlayEl.classList.contains('show');
        }

        // Click su "Accetta", anche quello simulato da AcceptOverlay quando la scelta è ricordata.
        acceptBtn.addEventListener('click', function () {
            load(pendingUrl);
        });

        document.addEventListener('click', function (event) {
            var trigger = event.target.closest('[data-sns-video]');
            if (!trigger || !window.bootstrap || !window.bootstrap.Modal) {
                return;
            }
            event.preventDefault();

            lastTrigger = trigger;
            pendingUrl = trigger.dataset.snsVideo;
            titleEl.textContent = trigger.dataset.snsVideoTitle || '';
            descriptionEl.textContent = trigger.dataset.snsVideoDescription || '';
            descriptionEl.hidden = !descriptionEl.textContent;

            if (consentGiven()) {
                load(pendingUrl);
            }

            window.bootstrap.Modal.getOrCreateInstance(modalEl).show(trigger);
        });

        modalEl.addEventListener('hide.bs.modal', function () {
            var instance = window.bootstrap.VideoPlayer.getInstance(playerEl);
            if (instance && instance.player) {
                instance.player.pause();
            }
        });

        modalEl.addEventListener('hidden.bs.modal', function () {
            if (lastTrigger) {
                lastTrigger.focus({ preventScroll: true });
            }
        });
    })();
</script>
