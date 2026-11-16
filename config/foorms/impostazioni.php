<?php

return [
    'view' => [
        'fields' => [
            'id' => [],
            'news_attive' => [],
            'eventi_attivi' => [],
            'hero_overlay_opacity' => [],
            'hero_la_normale_overlay_opacity' => [],
            'brand_titolo' => [],
            'brand_tagline' => [],
            'fascia_partner_attiva' => [],
            'media_policy_url' => [],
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
            'fascia_partner_attiva' => [],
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
            'hero_overlay_opacity' => [
                'default' => 45,
            ],
            'hero_la_normale_overlay_opacity' => [
                'default' => 68,
            ],
            'brand_titolo' => [],
            'brand_tagline' => [],
            'fascia_partner_attiva' => [
                'options' => 'boolean',
                'nulloption' => false,
                'default' => 1,
            ],
            'media_policy_url' => [],
        ],
        'relations' => [],
        'params' => [],
    ],
];