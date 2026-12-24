<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1, interactive-widget=resizes-content">
        <title>@yield('title', config('app.name', 'ITHub'))</title>
        <link rel="icon" type="image/png" href="{{ asset('favicon.png') }}">
        <link rel="shortcut icon" href="{{ asset('favicon.ico') }}">
        <link rel="apple-touch-icon" href="{{ asset('favicon.png') }}">

        @fonts
        @vite(['resources/css/app.css', 'resources/js/app.js'])
    </head>

    <body class="bg-slate-50 text-slate-800 antialiased">
        @unless(View::hasSection('hide_navbar'))
            @include('partials.navbar')
        @endunless

        <main>
            @yield('content')
        </main>

        @unless(View::hasSection('hide_footer'))
            @include('partials.footer')
        @endunless

        @stack('scripts')

        <script src="https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit" async></script>
    </body>
</html>
