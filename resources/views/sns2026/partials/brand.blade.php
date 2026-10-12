@php
    $showTagline = $showTagline ?? true;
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
            <div class="it-brand-title">OrientaMenti</div>
            @if ($showTagline)
                <div class="it-brand-tagline d-none d-md-block">Attività di orientamento della Scuola Normale Superiore</div>
            @endif
        </div>
    </a>
</div>
