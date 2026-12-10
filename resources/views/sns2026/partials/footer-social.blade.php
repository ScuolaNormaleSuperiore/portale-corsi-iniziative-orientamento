{{-- Social nel footer (layout_2026_10_07). Variabile: $socials. --}}
<ul class="list-inline text-left social">
    @foreach ($socials ?? [] as $social)
        <li class="list-inline-item">
            <a class="p-2 text-white"
               href="{{ $social['link'] }}"
               target="_blank"
               rel="noopener noreferrer">
                @if ($social['icona'])
                    <svg class="icon icon-sm icon-white align-top" aria-hidden="true">
                        <use href="{{ Theme::url('svg/sprites.svg') }}#{{ $social['icona'] }}"></use>
                    </svg>
                @elseif ($social['svg'])
                    <svg class="icon icon-sm icon-white align-top" fill="none" viewBox="{{ $social['svg']['viewBox'] ?? '0 0 64 57' }}" aria-hidden="true">
                        <path fill="#ffffff" d="{{ $social['svg']['path'] }}"></path>
                    </svg>
                @endif
                <span class="visually-hidden">{{ $social['nome'] }}</span>
            </a>
        </li>
    @endforeach
</ul>
