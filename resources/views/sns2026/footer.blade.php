{{-- Footer layout 2026: newsletter, partner, footer BI. --}}
@include('sns2026.partials.footer-newsletter-band')
@include('sns2026.partials.footer-partners')

<footer class="it-footer sns-footer" id="footer">
    <div class="it-footer-main">
        <div class="container">
            <section>
                <div class="row clearfix">
                    <div class="col-sm-12 pt-4">
                        <h2 class="h4">SCOPRI L'ORIENTAMENTO</h2>
                    </div>
                </div>
                <div class="row">
                    @foreach (collect($orientamentoFooterArray)->flatten() as $orientamentoFooterElement)
                            <div @class([
                                'col-lg-4 col-md-4 col-sm-12',
                                'pb-4' => $loop->last,
                                'pb-0' => ! $loop->last,
                            ])>
                                <div class="link-list-wrapper">
                                    <ul class="footer-list link-list clearfix mb-0">
                                        <li>
                                            <a class="list-item"
                                               href="/pagina-orientamento/{{ $orientamentoFooterElement->slug_it }}"
                                               title="{{ $orientamentoFooterElement->titolo_it }}">{{ $orientamentoFooterElement->titolo_it }}</a>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                    @endforeach
                </div>
            </section>

            <section class="py-4 border-white border-top">
                <div class="row">
                    <div class="col-lg-6 col-md-6 pb-2">
                        <h2 class="h4">Contatti</h2>
                        <p>
                            <strong>Scuola Normale Superiore</strong><br>
                            Piazza dei Cavalieri, 7 - 56125 Pisa
                        </p>
                        <p>
                            <strong>Orari uffici</strong>
                            @if (! empty($orariOperatoriLabels))
                                <br>
                                @foreach ($orariOperatoriLabels as $orarioLabel)
                                    {{ $orarioLabel }}@unless ($loop->last)<br>@endunless
                                @endforeach
                            @endif
                        </p>
                        <div class="link-list-wrapper">
                            <ul class="footer-list link-list clearfix">
                                <li>
                                    <a class="list-item" href="mailto:orientamento@sns.it"
                                       title="Invia email a orientamento@sns.it">orientamento@sns.it</a>
                                </li>
                                <li>+39 050 50 9307/9670/9057/9493</li>
                                <li>+39 3316990724</li>
                                <li>+39 3471092201</li>
                            </ul>
                        </div>
                    </div>

                    <div class="col-lg-6 col-md-6 pb-2 d-flex flex-column justify-content-end">
                        <div class="pb-2">
                            <h2 class="h4">Segui la Scuola Normale su</h2>
                            @include('sns2026.partials.footer-social')
                        </div>
                        <div id="footer-newsletter">
                            <h2 class="h4">Newsletter</h2>
                            <div class="row pt-4">
                                <div class="m-auto">
                                    <div class="form-group">
                                        <div class="input-group mb-3 newsletter-form sns-footer-newsletter">
                                            <label class="visually-hidden" for="footer-newsletter-email">Email per la newsletter</label>
                                            <input type="email"
                                                   required
                                                   class="form-control"
                                                   placeholder="Inserisci la tua email"
                                                   aria-label="Inserisci la tua email"
                                                   name="email"
                                                   id="footer-newsletter-email"
                                                   autocomplete="email">
                                            <button class="btn btn-primary" type="button">Iscriviti</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    </div>

    <div class="it-footer-small-prints clearfix">
        <div class="container">
            <ul class="it-footer-small-prints-list list-inline mb-0 d-flex flex-column flex-md-row">
                <li class="list-inline-item">
                    <a href="/pagina/media-policy" title="Media Policy">Media policy</a>
                </li>
                <li class="list-inline-item">
                    <a href="/pagina/privacy-policy" title="Privacy Policy">Privacy policy</a>
                </li>
                <li class="list-inline-item">
                    <a href="/pagina/dichiarazione-accessibilita" title="Dichiarazione di accessibilità">Dichiarazione di accessibilità</a>
                </li>
                <li class="list-inline-item" data-cc="show-preferencesModal">
                    <a href="#">Gestisci le preferenze cookie</a>
                </li>
            </ul>
        </div>
    </div>
</footer>
