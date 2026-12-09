<div class="it-header-center-wrapper theme-light">
    <div class="container">
        <div class="row">
            <div class="col-12">
                <div class="it-header-center-content-wrapper">
                    @include('sns2026.partials.brand')
                    <div class="it-right-zone">
                        @if (! empty($socials))
                            @include('sns2026.partials.social-links', ['socialVariant' => 'header'])
                        @endif
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>
