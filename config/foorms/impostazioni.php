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
            'social_attivi' => [],
            'social_instagram_url' => [],
            'social_bluesky_url' => [],
            'social_linkedin_url' => [],
            'social_facebook_url' => [],
            'social_youtube_url' => [],
            'media_policy_url' => [],
            'logo' => [],
        ],
    ],
    'search' => [
        'fields' => [
            'id' => [],
        ],
    ],
    'list' => [
        'basic_query_fields' => ['id'],
        'actions' => [
            'set' => [
                'allowed_fields' => [
                    'news_attive',
                    'eventi_attivi',
                    'fascia_partner_attiva',
                    'social_attivi',
                ],
            ],
        ],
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
            'social_attivi' => [],
            'id' => [],
        ],
        'relations' => [],
        'params' => [],
    ],
    'edit' => [
        'actions' => [
            'uploadfile' => [
                'allowed_fields' => [
                    'logo',
                ],
                'fields' => [
                    'logo' => [
                        'resource_type' => 'logo',
                        'max_size' => '2000',
                        'exts' => 'png,svg',
                    ],
                ],
            ],
        ],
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
            'social_attivi' => [
                'options' => 'boolean',
                'nulloption' => false,
                'default' => 1,
            ],
            'social_instagram_url' => [],
            'social_bluesky_url' => [],
            'social_linkedin_url' => [],
            'social_facebook_url' => [],
            'social_youtube_url' => [],
            'media_policy_url' => [],
            'logo' => [
                'save' => false,
            ],
        ],
        'relations' => [],
        'params' => [],
    ],
];