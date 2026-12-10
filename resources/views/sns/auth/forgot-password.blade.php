@extends('layouts.app')
@section('content-body')

    <div class="container-fluid px-0">
        @include('sns2026.partials.page-banner', [
            'title' => 'Recupera la password',
            'lead' => 'Inserisci l’indirizzo email associato al tuo account.',
            'breadcrumbs' => [
                'Home' => '/',
                'Accesso' => '/login',
                'Password dimenticata' => '#',
            ],
        ])

        <div class="container page-content">

            @if ($errors->any())
                <div class="row mb-4">
                    <div class="col-12">
                        @foreach ($errors->all() as $error)
                            <div class="alert alert-danger alert-dismissible fade show" role="alert">
                                {!! $error !!}
                            </div>
                        @endforeach
                    </div>
                </div>
            @endif

            @if (session()->has('status'))
                <div class="row mb-4">
                    <div class="col-12">
                            <div class="alert alert-success alert-dismissible fade show" role="alert">
                                {{session()->get('status')}}
                            </div>
                    </div>
                </div>
            @endif
            <p>
                Hai dimenticato la tua password? Inserisci qui sotto l'indirizzo e-mail con cui ti sei registrato, ti invieremo una mail con un link per re-impostarla.
            </p>

            <form method="POST" action="{{ route('password.email') }}">
                @csrf


                <div class="form-group">
                    <input type="email" class="form-control" id="id_email" name="email" value="{{old('email')}}">
                    <label for="id_email" class="" style="width: auto;">Indirizzo E-mail</label>



                </div>



                <div class="py-4 signup_buttons">
                    <button class="btn btn-primary" type="submit">Invia</button>

                </div>

            </form>
        </div>

    </div>

@endsection
