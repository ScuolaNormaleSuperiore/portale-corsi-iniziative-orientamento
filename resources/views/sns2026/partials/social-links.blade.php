@php
    $socialVariant = $socialVariant ?? 'header';
@endphp

<div @class([
    'it-socials',
    'sns-header-socials' => $socialVariant === 'header',
])>
    <span>Segui la Scuola Normale su</span>
    <ul>
        @foreach ($socials ?? [] as $social)
            <li>
                <a href="{{ $social['link'] }}" aria-label="{{ $social['nome'] }} della Scuola" target="_blank" rel="noopener noreferrer">
                    @if ($social['icona'])
                        <svg class="icon" aria-hidden="true">
                            <use href="{{ Theme::url('svg/sprites.svg') }}#{{ $social['icona'] }}"></use>
                        </svg>
                    @elseif ($social['svg'])
                        <svg class="icon" fill="{{ $social['svg']['fill'] }}" viewBox="{{ $social['svg']['viewBox'] }}" aria-hidden="true">
                            <path fill="currentColor" d="{{ $social['svg']['path'] }}"></path>
                        </svg>
                    @endif
                </a>
            </li>
        @endforeach
    </ul>
</div>
