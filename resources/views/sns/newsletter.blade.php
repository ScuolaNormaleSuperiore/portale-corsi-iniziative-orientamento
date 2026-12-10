@extends('layouts.app')
@section('content-body')

    {{-- Separatore full-width verso partner/footer: classe sns-page-separator sul wrapper fluido. --}}
    <div class="container-fluid px-0 page-newsletter sns-page-separator">
        @include('sns2026.partials.page-banner', [
            'title' => $pageTitle,
            'lead' => $pageLead,
            'breadcrumbs' => $breadcrumbs,
        ])

        <div class="container page-content">
            <div id="newsletter-result"
                 class="col-12 col-lg-8 newsletter-result"
                 role="status"
                 aria-live="polite"></div>

            <form class="newsletter-page-form col-12 col-lg-8" id="newsletter-page-form" novalidate>
                <div class="form-group">
                    <label class="active" for="newsletter-email">Indirizzo email</label>
                    <input type="email"
                           class="form-control"
                           id="newsletter-email"
                           name="email"
                           autocomplete="email"
                           required
                           value="{{ $prefillEmail }}">
                    <small class="form-text">Riceverai un messaggio per confermare l'iscrizione.</small>
                </div>

                <div class="form-check mt-3">
                    <input class="form-check-input"
                           type="checkbox"
                           id="newsletter-consent"
                           name="consent"
                           value="1"
                           required>
                    <label class="form-check-label" for="newsletter-consent">
                        Ho letto l'<a href="/pagina/privacy-policy">informativa sul trattamento dei dati</a>.
                    </label>
                </div>

                <button class="btn btn-primary mt-3" type="submit">Iscriviti</button>
            </form>
        </div>
    </div>
@stop
