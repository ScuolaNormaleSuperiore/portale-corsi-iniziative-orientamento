<?php

return [
    /*
      |--------------------------------------------------------------------------
      | Cupparis Datafile JSON
      |--------------------------------------------------------------------------
      |
      |
     */

    'providers' => [
//        'dcomunecsv' => \App\DatafileJsonProviders\ComuneIstat::class,
        //'duniemens' => \App\DatafileJsonProviders\MappaturaCap::class,
    ],

    'datafile_model_row' => \App\Models\DatafileJsonRow::class,
    'datafile_model' => \App\Models\DatafileJson::class,
];

