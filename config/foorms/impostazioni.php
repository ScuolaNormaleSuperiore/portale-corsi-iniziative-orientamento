<?php

return [
    'view' => [
        'fields' => [
            'id' => [],
            'news_attive' => [],
            'eventi_attivi' => [],
        ],
    ],
    'search' => [
        'fields' => [
            'id' => [],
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
            'news_attive' => [],
            'eventi_attivi' => [],
            'id' => [],
        ],
        'relations' => [],
        'params' => [],
    ],
    'edit' => [
        'fields' => [
            'id' => [],
            'news_attive' => [
                'options' => 'boolean',
                'nulloption' => false,
                'default' => 1,
            ],
            'eventi_attivi' => [
                'options' => 'boolean',
                'nulloption' => false,
                'default' => 1,
            ],
        ],
        'relations' => [],
        'params' => [],
    ],
];
