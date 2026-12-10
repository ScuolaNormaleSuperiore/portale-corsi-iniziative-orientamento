<?php

return [

    'view' => [
        'fields' => [
            'tipo' => [
            ],
            'giorno' => [
            ],
            'orario1_inizio' => [
            ],
            'orario1_fine' => [
            ],
            'orario2_inizio' => [
            ],
            'orario2_fine' => [
            ],
            'id' => [
            ],
        ],
    ],
    'search' => [
        'fields' => [
            'tipo' => [
                'operator' => 'like',
            ],
            'giorno' => [
                'options' => \App\Enums\OrariTipologie::getGiorniOptions(),
            ],
            'id' => [
            ],
        ],
    ],
    'list' => [
        'basic_query_fields' => ['id'],
        'dependencies' => [
            'search' => 'search',
        ],

        'pagination' => [
            'per_page' => 20,
            'pagination_steps' => [10, 20, 50],
        ],

        'fields' => [
            'tipo' => [
            ],
            'giorno' => [
            ],
            'orario1_inizio' => [
            ],
            'orario1_fine' => [
            ],
            'orario2_inizio' => [
            ],
            'orario2_fine' => [
            ],
            'id' => [
            ],
        ],
        'relations' => [
        ],
        'params' => [

        ],
    ],
    'edit' => [
        'fields' => [
            'tipo' => [
                'default' => \App\Enums\OrariTipologie::OPERATORI->value,
            ],
            'giorno' => [
                'options' => \App\Enums\OrariTipologie::getGiorniOptions(),
            ],
            'orario1_inizio' => [
            ],
            'orario1_fine' => [
            ],
            'orario2_inizio' => [
            ],
            'orario2_fine' => [
            ],
            'id' => [
            ],
        ],
        'relations' => [
        ],
        'params' => [

        ],
    ],
//    'insert' => [
//
//    ],

];
