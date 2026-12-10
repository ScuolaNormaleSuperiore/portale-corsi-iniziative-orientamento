<?php 
    $firstAnswer = 'Ciao e benvenuto/a nel servizio informativo dei Corsi di Orientamento della Scuola Normale Superiore. Come posso aiutarti?';
    try {
        $chatManifest     = file_get_contents(public_path('chat-app/manifest.json'));
        $chatManifestJSON = json_decode($chatManifest, true);
        $JSAssets         = $chatManifestJSON['entries']['index']['initial']['js'] ?? [];
        $CSSAssets        = $chatManifestJSON['entries']['index']['initial']['css'] ?? [];
    } catch (\Throwable $th) {
        $JSAssets  = [];
        $CSSAssets = [];
    }

    $config = [
        'firstAnswer' => $firstAnswer,
        'assets' => [
            'js' => $JSAssets,
            'css' => $CSSAssets,
        ]
    ];
?>
<div id="chat-container" style="position: fixed; z-index: 6;">
    <div class="d-none" id="chat" data-is-floating="true" data-first-answer="{{ $config['firstAnswer'] }}"></div>
    <div id="chat-loader"
        style="width: 100%; height: 100%; display: flex; justify-content: center; align-items: center; background-color: white; position: absolute; top: 0; left: 0; z-index: 10;">
        <div class="spinner-border text-primary" role="status">
            <span class="visually-hidden">Loading...</span>
        </div>
    </div>
</div>
@foreach ($config['assets']['js'] as $asset)
<script src="{{ $asset }}" defer></script>
@endforeach
{{-- Il CSS della chat serve solo nello shadow DOM del widget (lo carica utils/shadow.ts dall'href):
     come stylesheet della pagina riapplicherebbe Bootstrap Italia e il reset di Tailwind sopra sns-brand.css. --}}
@foreach ($config['assets']['css'] as $asset)
<link data-chat-styles rel="preload" as="style" href="{{ $asset }}">
@endforeach
<script>
    document.addEventListener('DOMContentLoaded', () => {
            const chat = document.getElementById('chat');

            // Pre-position the chat component in the container
            chat.style.opacity = '0';
            chat.style.position = 'absolute';
            chat.style.top = '0';
            chat.style.left = '0';
            chat.style.width = '100%';
            chat.style.height = '100%';
            chat.style.zIndex = '5';
            chat.style.outline = 'none'; // Prevent blue outline on focus
            chat.style.border = 'none'; // Ensure no border is applied
        });

        // Skiplink "Vai all'assistente virtuale": se il widget è pronto lo apre, altrimenti lascia andare il link a /chat
        document.addEventListener('click', (e) => {
            const link = e.target.closest && e.target.closest('[data-open-sns-chat]');
            if (!link || document.documentElement.dataset.snsChatReady !== 'true') return;
            e.preventDefault();
            window.dispatchEvent(new Event('sns-chat-open'));
        });

        window.addEventListener('sns-chat-is-loaded', () => {
            const chat = document.getElementById('chat');
            const loader = document.getElementById('chat-loader');

            chat.classList.remove('d-none');
            chat.offsetHeight; // Force reflow
            // Da qui il widget è visibile e focusabile: lo skiplink può aprirlo invece di andare a /chat
            document.documentElement.dataset.snsChatReady = 'true';
            chat.style.transition = 'opacity 0.3s ease';
            chat.style.opacity = '1';

            // Ensure no focus outline appears
            chat.style.outline = 'none';
            chat.style.border = 'none';

            loader.style.transition = 'opacity 0.3s ease';
            loader.style.opacity = '0';

            loader.addEventListener('transitionend', () => {
                loader.style.display = 'none';
            }, { once: true });
        }, { once: true });
</script>
<style>
    /* Additional CSS to prevent any focus outlines or borders */
    #chat {
        outline: none !important;
        box-shadow: none !important;
    }

    #chat-container {
        outline: none !important;
        border-bottom: 1px solid #dee2e6 !important;
        border-top: 1px solid #dee2e6 !important;
        height: 524px;
        width: 100%;
        position: relative;

        @media (width > 768px) {
            height: 727px;
        }
    }
</style>