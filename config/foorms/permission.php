<?php
return [
    'search' => [
        'fields' => [
            'id' =>[],
            'name' => [],
            'guard_name' => [],
        ],
        'relations' => [
            'roles' => [
                'fields'  => [
                    'id' => [],
                    'name' => [],
                    'guard_name' => []
                ]

            ],
        ]
        ],
    'list' => [
        'basic_query_fields' => ['name'],
        'fields' => [
            'id' =>[],
            'name' => [],
            'guard_name' => [],
        ],
        'relations' => [
            'roles' => [
                'fields'  => [
                    'id' => [],
                    'name' => [],
                    'guard_name' => []
                ]

            ],
        ]
    ]
];