<?php

namespace App\Services;

/*
 * CLASSE PER GESTIRE LA FASE DI UPLOADI UN FILE.
 * EVENTUALMENTE DA FARE COME PROVIDER E FACADE IN FUTURO.
 * PER ORA SERVIZIO AL VOLO COME SINGLETON.
 */

use Illuminate\Support\Str;

class UploadService extends \Gecche\Cupparis\App\Services\UploadService
{
    protected function setUploadValidationRulesLogo($maxFileSize, $exts = null)
    {
        $allowedExts = $exts ?: 'png,svg';
        $rules = [
            'max:'.$maxFileSize,
            'mimes:'.$allowedExts,
        ];
        $this->validationRules['logo'] = [
            'file' => implode('|', $rules),
        ];
    }

    public function getUrlLogo($tempFileName)
    {
        return '/downloadtemp/'.$tempFileName;
    }
}
