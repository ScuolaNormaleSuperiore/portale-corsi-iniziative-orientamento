<?php

return [
    'form-manager' => 'Gecche\\Cupparis\\App\\Foorm\\FoormManager',
    'submit_protocol' => 'form',
    'models_namespace' => 'App\\Models\\',
    'foorms_namespace' => 'App\\Foorm\\',
    'foorms_defaults_namespace' => 'Gecche\\Cupparis\\App\\Foorm\\Base\\',
    'foorms' => [
        0 => 'user',
        1 => 'materia',
        2 => 'settore',
        3 => 'regione',
        4 => 'provincia',
        5 => 'scuola',
        6 => 'dscuola',
        7 => 'dscuolaparitaria',
        8 => 'iniziativa',
        9 => 'corso',
        10 => 'filtro_selezione',
        11 => 'titolo_studio',
        12 => 'livello_linguistico',
        13 => 'professione',
        14 => 'modalita_conoscenza_sns',
        15 => 'candidato',
        16 => 'candidato_voti',
        17 => 'candidato_corso',
        18 => 'appuntamento',
        19 => 'pagina',
        20 => 'pagina_orientamento',
        21 => 'sezione_contenuto',
        22 => 'classe',
        23 => 'materia_orientamento',
        24 => 'studente_orientamento',
        25 => 'news',
        26 => 'evento',
        27 => 'sezione_layout',
        28 => 'categoria_video',
        29 => 'video',
        30 => 'scuola_richiesta',
        31 => 'avviso',
        32 => 'copertina',
        33 => 'pagina_info',
        34 => 'nazione',
        35 => 'comune',
        36 => 'faq_categoria',
        37 => 'faq',
        38 => 'cupparis_entity',
        39 => 'categoria_iniziativa',
    ],
    'foorm-actions' => [
        0 => 'multi-delete',
        1 => 'set',
        2 => 'autocomplete',
        3 => 'uploadfile',
        4 => 'pdf-export',
        5 => 'csv-export',
        6 => 'xls-export',
        7 => 'media-download',
        8 => 'approva-bulk',
    ],
    'foorm-c-actions' => [
        0 => 'flush-datafile',
    ],
    'types_fallbacks' => [
        'insert' => 'edit',
    ],
    'bool-false-value' => 0,
    'bool-false-label' => 'No',
    'bool-true-value' => 1,
    'bool-true-label' => 'Sì',
    'null-value' => -1,
    'null-label' => 'Seleziona...',
    'any-label' => 'Qualsiasi',
    'no-value' => -2,
    'no-label' => 'Nessun valore',
    'relations_save_types' => [
        'belongs_to_many' => 'standard',
        'has_many' => 'standard',
        'belongs_to' => 'standard',
    ],
    'expected_input_values' => [
    ],
    'actions' => [
        'delete' => [
        ],
        'multi-delete' => [
        ],
        'set' => [
            'allowed_fields' => [
            ],
        ],
        'autocomplete' => [
            'banned_fields' => [
            ],
            'provincia_id' => [
                'model' => 'cup_geo_provincia',
            ],
        ],
        'uploadfile' => [
            'allowed_fields' => [
                0 => 'fotos|resource',
                1 => 'attachments|resource',
            ],
            'fields' => [
                'fotos|resource' => [
                    'resource_type' => 'foto',
                ],
                'attachments|resource' => [
                    'resource_type' => 'attachment',
                ],
            ],
        ],
    ],
    'types_defaults' => [
        'list' => [
            'pagination' => [
                'per_page' => 10,
                'no_paginate_value' => 1000000,
                'pagination_steps' => [
                    0 => 10,
                    1 => 25,
                    2 => 50,
                    3 => 100,
                ],
            ],
            'allowed_actions' => [
                'delete' => true,
                'multi-delete' => true,
                'set' => true,
                'csv-export' => true,
                'pdf-export' => true,
            ],
        ],
        'edit' => [
            'allowed_actions' => [
                'autocomplete' => true,
                'uploadfile' => true,
                'pdf-export' => true,
            ],
        ],
        'insert' => [
            'allowed_actions' => [
                'autocomplete' => true,
                'uploadfile' => true,
            ],
        ],
        'search' => [
            'allowed_actions' => [
                'autocomplete' => true,
            ],
        ],
        'view' => [
            'allowed_actions' => [
                'pdf-export' => true,
            ],
        ],
    ],
];