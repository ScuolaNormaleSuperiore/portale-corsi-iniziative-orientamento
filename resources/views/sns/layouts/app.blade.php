<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml">
    @include('sns.includes.head')
    <body class="bg-white">

        <div class="skiplink">
            <a class="visually-hidden-focusable" href="#main-container">Vai ai contenuti</a>
            <a class="visually-hidden-focusable" href="#footer">Vai al
                footer</a>
            @if(!Route::is('chat'))
                {{-- Apre il widget chat (che vive in fondo alla pagina, nello shadow DOM);
                     senza widget pronto il link porta alla pagina /chat. --}}
                <a class="visually-hidden-focusable" href="{{ route('chat') }}" data-open-sns-chat>Vai all'assistente virtuale</a>
            @endif

        </div>

        @include('sns2026.header')
        <main id="main-container">
            @yield('content-body')
        </main>

        @include('sns2026.footer')
        @stack('page-modals')
        @include('sns.includes.scripts')
        @if(!Route::is('chat') )
            @include('sns2026.partials.floating-chat')
        @endif
    </body>
</html>
