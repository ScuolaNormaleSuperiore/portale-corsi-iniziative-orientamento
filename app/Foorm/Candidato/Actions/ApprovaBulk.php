<?php

namespace App\Foorm\Candidato\Actions;

use App\Enums\CandidatoStatuses;
use App\Models\Candidato;
use App\Models\Iniziativa;
use Gecche\Foorm\FoormAction;
use Illuminate\Support\Arr;
use Illuminate\Support\Facades\Log;

class ApprovaBulk extends FoormAction
{
    protected $modelKeys = [];

    protected $models = null;

    protected function init()
    {
        $this->modelKeys = Arr::wrap(Arr::get($this->input, 'ids', []));
        $this->models = Candidato::whereIn('id',$this->modelKeys)->get();
    }

    public function validateAction()
    {
        if ($this->models->count() == 0) {
            throw new \Exception("Nessun candidato selezionato.");
        }

        $statuses = array_unique($this->models->pluck('status')->toArray());
        if ($statuses !== [CandidatoStatuses::INVIATA->value]) {
            throw new \Exception("Selezionare solo candidature inviate.");
        }

        $iniziative = $this->models->pluck('iniziativa_id')->unique();

        if ($iniziative->count() !== 1) {
            throw new \Exception("Le candidature devono essere tutte della stessa iniziativa.");
        }

        $iniziativa = Iniziativa::find($iniziative->first());

        if (!$iniziativa) {
            throw new \Exception("Iniziativa non trovata");
        }

        $iniziativa->checkPostiDaCandidature($this->models,true);

        return true;
    }

    public function performAction()
    {
        foreach ($this->models as $model) {
            $model->makeTransitionAndSave(CandidatoStatuses::APPROVATA->value);
        }
        $this->actionResult = [
            'approve-bulk' => "ok",
            'ids' => $this->modelKeys,
        ];

        return $this->actionResult;
        // TODO: Implement performAction() method.
    }


}
