<?php

return [
    'services' => [
        Marley71\CupGuiVue\WebSockets\SystemService::class, //classi che espletano servizi websocket
        Marley71\CupGuiVue\WebSockets\DbService::class,
        Marley71\CupGuiVue\WebSockets\RolesService::class
    ],
    'cupparis-primevue-git' => 'https://github.com/marley71/cupparis-primevue.git', //'git@github.com:marley71/cupparis-primevue.git',
    'cupparis-primevue-branch' => 'v4',  // branch libreria cupparis-primevue
    //'cupparis_primevue_path' => env('VUEAPP_CUPPARIS_PRIMEVUE',resource_path('cupparis-primevue')), // path dove vogliamo venga installata la cupparis-primevue
    'env' => [
        'local' => [  // crea il file env per vite .env.local
            "VITE_APP_USE_API" => 1,
            "VITE_APP_DYNAMIC_ENV" => "/data/dynamic-conf.json",
            "VITE_APP_DEV_MENU" => 1,
            "VITE_API_MENU" => "/api/app-menu",
            "VITE_WEBSOCKET_SERVER" => "ws://" . env('VUEAPP_DOMAIN', 'localhost') . ':' . env('VUEAPP_WEBSOCKET_PORT', 7071),
            "VITE_WEB_SOCKET_SERVICES" => "system,db,roles",   // servizi da utilizzare un sottoinsieme dei services definiti sopra
            "VITE_MODE" => "dev",
            "VITE_RESOURCES_PATH" => base_path(env('VUEAPP_APPLICATION_PATH', 'resources/vue-application-v4')), // path dove ci saranno le risorse dell'applicazione
            "VITE_APP_TARGET" => env('APP_URL', 'localhost'),
            "APP_DOMAIN" => env('VUEAPP_DOMAIN'),
            "APP_TARGET" => env('APP_URL', 'localhost'),
            "APP_HOST" => env('VUEAPP_HOST', '0.0.0.0'), // url in ascolto del server npm vite
            "APP_PORT" => env('VUEAPP_PORT', '8001'),  // porta in ascolto del server npm vite
            "APP_RESOURCES_PATH" => base_path(env('VUEAPP_APPLICATION_PATH', 'resources/vue-application-v4')), // path dove ci saranno le risorse dell'applicazione
            "APP_CUPPARIS_PRIMEVUE" => base_path(env('VUEAPP_FOLDER', 'resources')) . '/cupparis-primevue', // path dove si trova la libreria cupparis-primevue
            "APP_CERT_PATH" => env('VUEAPP_CERT_FOLDER', null),
            "VITE_PUBLISH_DIR" => '/@fs/' . base_path(env('VUEAPP_APPLICATION_PATH', 'resources/vue-application-v4') . '/src/application/assets/html-template/'),
            "VITE_HELP_DIR" => '/@fs/' . base_path(env('VUEAPP_APPLICATION_PATH', 'resources/vue-application-v4')) . '/cupparis-primevue/',
            "VITE_APP_NAME" => env('APP_NAME', 'Cupparis Application')
        ],
        'production' => [ // crea il file env per vite .env.production
            "VITE_APP_USE_API" => 1,
            "VITE_APP_DINAMIC_CONF" => "/data/dynamic-conf.json",
            "VITE_APP_DYNAMIC_ENV" => "/data/dynamic-conf.json",
            "VITE_API_MENU" => "/api/app-menu",
            "VITE_MODE" => "prod",
            "VITE_APP_DEV_MENU" => 0,
            "VITE_RESOURCES_PATH" => base_path(env('VUEAPP_APPLICATION_PATH', 'resources/vue-application-v4')), // path dove ci saranno le risorse dell'applicazione
            "VITE_PUBLISH_DIR" => "/roma-vue/data/html-template/",
            "VITE_APP_NAME" => env('APP_NAME', 'Cupparis Application'),
            "VITE_APP_TARGET" => ''
        ]
    ],
    "app_folder" => base_path(env('VUEAPP_FOLDER', 'resources')),
    "application_path" => base_path(env('VUEAPP_FOLDER', 'resources') . '/vue-application-v4'),
    "roma_path" => base_path(env('VUEAPP_FOLDER', 'resources') . '/roma-vue-4.0.0'),
    "cupparis_primevue_path" => base_path(env('VUEAPP_FOLDER', 'resources') . '/cupparis-primevue'),
    "php_bin" => env('PHP_BIN', 'php'),
    // menu applicazione se la proprietà visibile non e' settato la voce viene vista da tutti
    "menu" => [
        [
            "label" => 'Migration',
            "icon" => 'fal fa-lightbulb',
            "to" => '/manage/ModelCupparisEntity',
            //"visible" => ['Admin','Operatore'],  // mi aspetto il ruolo per il quale e' visibile
            "visible" => ['Superutente'],
        ],
        [
            "label" => 'Candidati',
            'icon' => 'fal fa-list-alt',
            "items" => [
                [
                    "label" => 'Candidati', "icon" => 'fal fa-graduation-cap', "to" => '/manage/ModelCandidato'
                ],
            ],
        ],
        [
            "label" => 'Iniziative e corsi',
            'icon' => 'fal fa-calendar-alt',
            "items" => [
                [
                    "label" => 'Iniziative', "icon" => 'fal fa-list-alt', "to" => '/manage/ModelIniziativa'
                ],
                [
                    "label" => 'Corsi', "icon" => 'fal fa-book', "to" => '/manage/ModelCorso'
                ],
            ],
        ],
        [
            "label" => 'Gestione editoriale',
            'icon' => 'fal fa-edit',
            "items" => [
                [
                    "label" => 'Pagine orientamento', "icon" => 'fal fa-file-alt', "to" => '/manage/ModelPaginaOrientamento'
                ],
                [
                    "label" => 'Pagine standard', "icon" => 'fal fa-file-alt', "to" => '/manage/ModelPagina'
                ],
                [
                    "label" => 'Pagine info corsi', "icon" => 'fal fa-file-alt', "to" => '/manage/ModelPaginaInfo'
                ],
//                    [
//                        "label" => 'News', "icon" => 'fal fa-newspaper', "to" => '/manage/ModelNews'
//                    ],
                [
                    "label" => 'Eventi', "icon" => 'fal fa-bullhorn', "to" => '/manage/ModelEvento'
                ],
                [
                    "label" => 'Sportello studenti', "icon" => 'fal fa-users', "to" => '/manage/ModelStudenteOrientamento'
                ],
                [
                    "label" => 'Video', "icon" => 'fab fa-youtube', "to" => '/manage/ModelVideo'
                ],
                [
                    "label" => 'Testi statici', "icon" => 'fal fa-font', "to" => '/manage/ModelSezioneLayout'
                ],
                [
                    "label" => 'Avvisi', "icon" => 'fal fa-exclamation-circle', "to" => '/manage/ModelAvviso'
                ],
                [
                    "label" => 'Copertina', "icon" => 'fal fa-star', "to" => '/manage/ModelCopertina/edit/1'
                ],
                [
                    "label" => 'Categorie FAQ', "icon" => 'fal fa-question-circle', "to" => '/manage/ModelFaqCategoria'
                ],
                [
                    "label" => 'FAQs', "icon" => 'fal fa-question', "to" => '/manage/ModelFaq'
                ],
            ],
        ],
        [
            "label" => 'Scuole',
            'icon' => 'fal fa-school',
            "items" => [
                [
                    "label" => 'Scuole', "icon" => 'fal fa-school', "to" => '/manage/ModelScuola'
                ],
                [
                    "label" => 'Importa scuole pubbliche', "icon" => "fal fa-upload", "to" => '/import/ModelDScuola',
                    "visible" => ['Superutente'],
                ],
                [
                    "label" => 'Importa scuole paritarie', "icon" => "fal fa-upload", "to" => '/import/ModelDScuolaParitaria',
                    "visible" => ['Superutente'],
                ],
            ],
        ],
        [
            "label" => 'Admin',
            'icon' => 'fal fa-toolbox',
            "items" => [
//                    [
//                        "label" =>'Dashboard', "icon"=>'fal fa-tachometer-alt', "to"=>'/'
//                    ],
                [
                    "label" => 'Utenti', "icon" => 'fal fa-users', "to" => '/manage/ModelUser',
                    "visible" => ['Superutente'],
                ],
                [
                    "label" => 'Richieste scuole', "icon" => 'fal fa-question-circle', "to" => '/manage/ModelScuolaRichiesta',
                    "visible" => ['Superutente'],
                ],

                [
                    "label" => 'Tabelle di supporto', "icon" => 'fal fa-wrench', "to" => '/tabelle',
                    "visible" => ['Superutente'],
                ],
            ]
        ]
    ]
];
