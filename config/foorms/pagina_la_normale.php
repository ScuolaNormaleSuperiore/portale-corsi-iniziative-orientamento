<?php

return [
    'view' => [
        'fields' => [
            'id' => [],
            'titolo_it' => [],
            'sottotitolo_it' => [],
            'intro_it' => [],
            'attivo' => [],
        ],
    ],
    'search' => [
        'fields' => [
            'titolo_it' => [
                'operator' => 'like',
            ],
            'id' => [],
        ],
    ],
    'list' => [
        'basic_query_fields' => ['titolo_it'],
        'dependencies' => [
            'search' => 'search',
        ],
        'pagination' => [
            'per_page' => 20,
            'pagination_steps' => [10, 20, 50],
        ],
        'fields' => [
            'titolo_it' => [],
            'attivo' => [],
            'id' => [],
        ],
        'relations' => [],
        'params' => [],
    ],
    'edit' => [
        'actions' => [
            'uploadfile' => [
                'allowed_fields' => [
                    'fotos|resource',
                ],
                'fields' => [
                    'fotos|resource' => [
                        'resource_type' => 'foto',
                        'exts' => 'jpg,png,webp',
                    ],
                ],
            ],
        ],
        'fields' => [
            'id' => [],
            'titolo_it' => [],
            'sottotitolo_it' => [],
            'intro_it' => [],
            'aree_titolo_it' => [],
            'aree_sottotitolo_it' => [],
            'cta_titolo_it' => [],
            'cta_testo_it' => [],
            'cta_primario_testo' => [],
            'cta_primario_link' => [],
            'cta_secondario_testo' => [],
            'cta_secondario_link' => [],
            'attivo' => [
                'options' => 'boolean',
                'nulloption' => false,
                'default' => 1,
            ],
        ],
        'relations' => [
            'statistiche' => [
                'fields' => [
                    'id' => [],
                    'valore' => [],
                    'etichetta_it' => [],
                    'ordine' => [],
                ],
                'orderKey' => 'ordine',
            ],
            'sezioni' => [
                'fields' => [
                    'id' => [],
                    'codice' => [],
                    'eyebrow_it' => [],
                    'titolo_it' => [],
                    'testo_it' => [],
                    'link_testo' => [],
                    'link' => [],
                    'layout' => [],
                    'ordine' => [],
                ],
                'orderKey' => 'ordine',
            ],
            'aree' => [
                'fields' => [
                    'id' => [],
                    'titolo_it' => [],
                    'testo_it' => [],
                    'ordine' => [],
                ],
                'orderKey' => 'ordine',
            ],
            'fotos' => [
                'fields' => [
                    'id' => [],
                    'nome' => [],
                    'descrizione' => [],
                    'resource' => [],
                    'ordine' => [],
                ],
                'orderKey' => 'ordine',
                'beforeNewCallbackMethods' => ['setFieldsFromResource'],
                'beforeUpdateCallbackMethods' => ['setFieldsFromResource'],
                'afterNewCallbackMethods' => ['filesOps'],
                'afterUpdateCallbackMethods' => ['filesOps'],
            ],
        ],
        'params' => [],
    ],
];
