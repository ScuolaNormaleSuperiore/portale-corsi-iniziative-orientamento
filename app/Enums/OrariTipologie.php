<?php

namespace App\Enums;

use Gecche\Cupparis\App\Enums\EnumHelperTrait;
use Gecche\FSM\Contracts\FSMConfigInterface;
use Illuminate\Support\Arr;

enum OrariTipologie: string
{
    use EnumHelperTrait;

    case OPERATORI = 'operatori';
//    case VALIDATION = 'validation';
//    case REFERENT_REJECTED = 'referent_rejected';

    public static function getLangKey($case)
    {
        return 'enums.statuses.orari_tipologie.' . $case->value;
    }

    public static function getGiorniOptions() {
        return [
            'lun' => 'Lunedì',
            'mar' => 'Martedì',
            'mer' => 'Mercoledì',
            'gio' => 'Giovedì',
            'ven' => 'Venerdì',
            'sab' => 'Sabato',
            'dom' => 'Domenica',
        ];
    }

}

// see https://emekambah.medium.com/php-enum-and-use-cases-in-laravel-ac015cf181ad
