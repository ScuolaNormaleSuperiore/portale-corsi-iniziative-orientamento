<?php

return [
  'models' => [
    'permission' => 'App\\Models\\Permission',
    'role' => 'App\\Models\\Role',
  ],
  'table_names' => [
    'roles' => 'roles',
    'permissions' => 'permissions',
    'model_has_permissions' => 'model_has_permissions',
    'model_has_roles' => 'model_has_roles',
    'role_has_permissions' => 'role_has_permissions',
  ],
  'column_names' => [
    'model_morph_key' => 'model_id',
  ],
  'display_permission_in_exception' => false,
  'enable_wildcard_permission' => false,
  'cache' => [
    'expiration_time' => 
    \DateInterval::__set_state(array(
       'from_string' => true,
       'date_string' => '24 hours',
    )),
    'key' => 'spatie.permission.cache',
    'model_key' => 'name',
    'store' => 'default',
  ],
  'cupparis' => [
    'guards' => [
      0 => 'web',
    ],
    'roles' => [
      'web' => [
        0 => 'Superutente',
        1 => 'Login',
        2 => 'Admin',
        3 => 'Operatore',
        4 => 'Scuola',
        5 => 'Studente',
        6 => 'ApiUser',
      ],
    ],
    'models' => [
      0 => 'user',
      1 => 'materia',
      2 => 'settore',
      3 => 'regione',
      4 => 'provincia',
      5 => 'scuola',
      6 => 'dscuola',
      7 => 'iniziativa',
      8 => 'corso',
      9 => 'filtro_selezione',
      10 => 'titolo_studio',
      11 => 'livello_linguistico',
      12 => 'professione',
      13 => 'modalita_conoscenza_sns',
      14 => 'candidato',
      15 => 'candidato_voti',
      16 => 'candidato_corso',
      17 => 'pagina',
      18 => 'pagina_orientamento',
      19 => 'pagina_info',
      20 => 'news',
      21 => 'evento',
      22 => 'video',
      23 => 'sezione_layout',
      24 => 'materia_orientamento',
      25 => 'categoria_video',
      26 => 'studente_orientamento',
      27 => 'avviso',
      28 => 'copertina',
      29 => 'comune',
      30 => 'nazione',
      31 => 'faq_categoria',
      32 => 'faq',
      33 => 'categoria_iniziativa',
      34 => 'orario',
      35 => 'pagina_la_normale',
      36 => 'impostazioni',
    ],
    'models_permissions_prefixes' => [
      'web' => [
        0 => 'edit',
        1 => 'create',
        2 => 'view',
        3 => 'list',
        4 => 'delete',
        5 => 'menu',
        6 => 'tab',
        7 => 'listing',
        8 => 'datafile',
      ],
    ],
    'other_permissions' => [
      'web' => [
      ],
    ],
  ],
  'admin_roles' => [
    0 => 'Superutente',
    1 => 'Admin',
    2 => 'Operatore',
  ],
  'policies' => [
    'models' => [
      '\\App\\Models\\CategoriaIniziativa' => '\\App\\Policies\\CategoriaIniziativaPolicy',
      '\\App\\Models\\Orario' => '\\App\\Policies\\OrarioPolicy',
    ],
  ],
];