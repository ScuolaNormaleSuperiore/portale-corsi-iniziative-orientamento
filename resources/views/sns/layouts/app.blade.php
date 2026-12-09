<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml">
    @include('sns.includes.head')
    <body class="bg-white">

        <div class="skiplink">
            <a class="visually-hidden-focusable" href="#main-container">Vai ai contenuti</a>
            <a class="visually-hidden-focusable" href="#footer">Vai al
                footer</a>

        </div>

        @include('sns2026.header')
        <main id="main-container">
            @yield('content-body')
        </main>

        @include('sns2026.footer')
        @stack('page-modals')
        @include('sns.includes.scripts')
        @yield('extra-scripts')
        @if(!Route::is('chat') )
            @include('sns2026.partials.floating-chat')
        @endif
    </body>
</html>
