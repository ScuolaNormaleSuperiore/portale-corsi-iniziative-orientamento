<?php

namespace App\Enums;

use Gecche\Cupparis\App\Enums\EnumHelperTrait;

enum EventoTipo: string
{
    use EnumHelperTrait;

    case IN_PRESENZA = 'in_presenza';
    case ONLINE = 'online';
    case IBRIDO = 'ibrido';

    public static function getLangKey($case): string
    {
        return 'enums.statuses.evento_tipo.' . $case->value;
    }
}
