@php
    $showTagline = $showTagline ?? true;
    $brandTitle = filled($impostazioni->brand_titolo ?? null)
        ? $impostazioni->brand_titolo
        : 'OrientaMenti';
    $brandTagline = filled($impostazioni->brand_tagline ?? null)
        ? $impostazioni->brand_tagline
        : 'Attività di orientamento della Scuola Normale Superiore';
@endphp

<div class="it-brand-wrapper">
    <a href="/">
        <img
            class="sns-logo"
            src="{{ Theme::url('assets/logo_sns.png') }}"
            width="148"
            height="90"
            alt="Scuola Normale Superiore"
        >
        <div class="it-brand-text">
            <div class="it-brand-title">{{ $brandTitle }}</div>
            @if ($showTagline && filled($brandTagline))
                <div class="it-brand-tagline d-none d-md-block">{{ $brandTagline }}</div>
            @endif
        </div>
    </a>
</div>