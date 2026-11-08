{{-- Header layout 2026: skip link + slim bar + brand/social + navigazione (desktop e mobile). --}}
@include('sns2026.skip-link')

<header class="it-header-wrapper" id="header">
    @include('sns2026.header-slim')
    @include('sns2026.header-center')
    @include('sns2026.partials.candidature-access-banner')
    @include('sns2026.header-navbar')
</header>

@include('sns2026.scripts.header-mobile')
