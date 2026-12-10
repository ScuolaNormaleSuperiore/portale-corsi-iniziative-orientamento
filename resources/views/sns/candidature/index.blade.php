@extends('layouts.app')
@section('content-body')

    <div class="container-fluid px-0">
        @include('sns2026.partials.page-banner', [
            'title' => $nomeCognome,
            'breadcrumbs' => [
                'Home' => '/',
                'Candidature' => '#',
            ],
        ])

        <div class="container page-content">
            @if (isset($errors) && count($errors) > 0)
                @foreach ($errors as $error)
                    <div class="alert alert-danger alert-dismissible fade show" role="alert">
                        {!! $error !!}
                    </div>
                @endforeach
            @endif
            @if (isset($success) && $success)
                <div class="alert alert-success alert-dismissible fade show" role="alert">
                    {!! $success !!}
                </div>
            @endif

            <div class="prose col-12 col-lg-10 mb-5">
                @if ($ruolo == 'Scuola')
                    <p>Da questa pagina puoi candidare gli studenti della tua scuola alle nostre iniziative di orientamento.</p>
                @else
                    <p>
                        Per ogni corso è disponibile un pulsante per avviare la candidatura.
                        <strong>Il modulo è unico per tutti i corsi.</strong>
                    </p>
                    <p>
                        Durante la compilazione vengono richieste informazioni personali e dati sul corso scelto.
                        Prima di iniziare, consulta
                        <a href="/pagina-orientamento/guida-alla-compilazione-della-candidatura-1">la guida alla compilazione della domanda</a>
                        per sapere quali dati ti serviranno.
                    </p>
                    <p>
                        Con il pulsante <strong>Salva</strong> puoi salvare la candidatura in bozza e completarla in seguito.
                    </p>
                @endif
            </div>

            @if ($ruolo == 'Scuola' && ! $user->scuola)
                <p class="text-muted">
                    Al momento risultano dei problemi con il tuo account come referente che non sembra essere
                    associato ad una scuola.
                    Si prega di contattare gli amministratore del sistema in caso di errore.
                </p>
            @else
                <section class="candidature-iniziative-list" aria-label="Iniziative con candidature aperte">
                    <div class="row g-4 candidature-iniziative-grid">
                        @forelse ($iniziative as $iniziativa)
                            @include('sns2026.partials.candidatura-iniziativa-item', [
                                'iniziativa' => $iniziativa,
                                'ruolo' => $ruolo,
                            ])
                        @empty
                            <div class="col-12">
                                <p class="text-muted mb-0">
                                    Al momento non risultano iniziative attive.
                                    La invitiamo a consultare nuovamente questa sezione in futuro o a contattare gli uffici competenti per eventuali ulteriori informazioni.
                                </p>
                            </div>
                        @endforelse
                    </div>
                </section>
            @endif
        </div>
    </div>

    <div class="it-example-modal">
        <div class="container">
            <div class="modal" tabindex="-1" role="dialog" id="modal-delete-candidatura"
                 aria-labelledby="modal7Title">
                <div class="modal-dialog modal-lg" role="document">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h5 class="modal-title" id="modal7Title">Cancellazione candidatura</h5>
                        </div>
                        <div class="modal-body">
                            <p>Confermi la cancellazione della candidatura?</p>
                        </div>
                        <div class="modal-footer" id="modal-delete-candidatura-footer">
                            <button class="btn btn-primary btn-sm" id="delete-candidatura-button-modal" type="button">
                                Conferma cancellazione
                            </button>
                            <button class="btn btn-outline-secondary btn-sm" type="button" data-bs-dismiss="modal">Torna
                                indietro
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <script>
        document.addEventListener("DOMContentLoaded", function () {

            let deleteModal = new bootstrap.Modal(document.getElementById('modal-delete-candidatura'), {});

            let modalFooter = document.getElementById('modal-delete-candidatura-footer');
            let buttons = document.getElementsByClassName('delete-candidatura');

            for (var i = 0, len = buttons.length; i < len; i++) {
                buttons[i].addEventListener('click', function (ev) {
                    var el = ev.target;
                    var form = el.closest('form');
                    var candidaturaId = el.getAttribute('data-candidatura');

                    document.getElementById('delete-candidatura-button-modal').remove();
                    var deleteButton = document.createElement('button');
                    deleteButton.classList.add("btn", "btn-primary", "btn-sm");
                    deleteButton.setAttribute('type', 'button');
                    deleteButton.setAttribute('id', 'delete-candidatura-button-modal');
                    deleteButton.innerText = 'Conferma cancellazione';

                    modalFooter.prepend(deleteButton)
                    deleteButton.addEventListener('click', function () {
                        form.submit();
                    });

                    deleteModal.show();
                }, false);
            }

        })
    </script>
@stop
