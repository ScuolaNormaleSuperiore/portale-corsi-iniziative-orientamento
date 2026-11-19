<?php

namespace App\Foorm\Impostazioni;

use Gecche\Cupparis\App\Foorm\Base\FoormEdit as BaseFoormEdit;
use Illuminate\Support\Arr;

class FoormEdit extends BaseFoormEdit
{
    protected mixed $pendingLogoInput = null;

    protected function setFieldsToModel($model, $configFields, $input)
    {
        $this->pendingLogoInput = Arr::get($input, 'logo');
        parent::setFieldsToModel($model, $configFields, $input);
    }

    protected function saveModel($input)
    {
        parent::saveModel($input);

        if (array_key_exists('logo', $input)) {
            $this->model->persistLogoFromInput($this->pendingLogoInput);
            $this->model = $this->model->fresh();
        }
    }

    public function finalizeData($finalizationFunc = null)
    {
        parent::finalizeData($finalizationFunc);
        $this->formData['logo'] = $this->model->getLogoResource();
    }
}