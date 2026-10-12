<head>
    <meta charset="UTF-8">
    <title>{{isset($headTitle) ? ($headTitle . ' - ') : ''}}{{config('app.name',"SNS - Orientamenti")}}</title>
    <meta name="description" content="...">
    <meta name="theme-color" content="#005a74">

    <meta name="viewport" content="width=device-width, maximum-scale=5, initial-scale=1">
    <!--[if IE]><meta http-equiv='X-UA-Compatible' content='IE=edge,chrome=1'><![endif]-->

    {!! \Igaster\LaravelTheme\Facades\Theme::css('css/design-tokens-italia.css') !!}
    {!! \Igaster\LaravelTheme\Facades\Theme::css('css/bootstrap-italia.min.css') !!}
    {!! \Igaster\LaravelTheme\Facades\Theme::css('css/sns-brand.css') !!}
    {!! \Igaster\LaravelTheme\Facades\Theme::css('css/sns-legacy-forms.css') !!}
    {!! \Igaster\LaravelTheme\Facades\Theme::css('css/cookieconsent.css') !!}

    @include('includes/fonts')
    <!-- favicon -->
    <link rel="shortcut icon" href="{!! \Igaster\LaravelTheme\Facades\Theme::url('favicon.ico') !!}">

    <style>
        .card-body.card-orientamento,
        .card.card-orientamento,
        .card-orientamento {
            background-image: url('{!! \Igaster\LaravelTheme\Facades\Theme::url('images/card-1x.png') !!}');
        }
    </style>
</head>
