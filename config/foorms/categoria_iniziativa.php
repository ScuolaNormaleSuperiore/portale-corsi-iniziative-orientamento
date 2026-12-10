<?php

return [

    'view' => [
        'fields' => [
            'nome' => [
            ],
            'id' => [
            ],
        ],
    ],
    'search' => [
        'fields' => [
            'nome' => [
                'operator' => 'like',
            ],
            'id' => [
            ],
        ],
    ],
    'list' => [
        'basic_query_fields' => ['nome'],
        'dependencies' => [
            'search' => 'search',
        ],

        'pagination' => [
            'per_page' => 20,
            'pagination_steps' => [10, 20, 50],
        ],

        'fields' => [
            'nome' => [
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
            'nome' => [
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
