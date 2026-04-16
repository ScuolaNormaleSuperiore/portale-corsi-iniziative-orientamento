<?php

namespace Tests\Unit;

use App\Models\Candidato;
use Tests\TestCase;

class CandidatoFratelliTitoloStudioTest extends TestCase
{
    public function test_candidato_exposes_fratelli_titolo_studio_relations()
    {
        $candidato = new Candidato();

        $this->assertArrayHasKey('titoloFrat1', Candidato::$relationsData);
        $this->assertArrayHasKey('titoloFrat2', Candidato::$relationsData);
        $this->assertArrayHasKey('titoloFrat3', Candidato::$relationsData);

        $this->assertSame('frat1_titolo_studio_id', Candidato::$relationsData['titoloFrat1']['foreignKey']);
        $this->assertSame('frat2_titolo_studio_id', Candidato::$relationsData['titoloFrat2']['foreignKey']);
        $this->assertSame('frat3_titolo_studio_id', Candidato::$relationsData['titoloFrat3']['foreignKey']);

        $this->assertSame('frat1_titolo_studio_id', $candidato->titoloFrat1()->getForeignKeyName());
        $this->assertSame('frat2_titolo_studio_id', $candidato->titoloFrat2()->getForeignKeyName());
        $this->assertSame('frat3_titolo_studio_id', $candidato->titoloFrat3()->getForeignKeyName());
    }

    public function test_configs_expose_fratelli_titolo_studio_fields()
    {
        $candidaturaConfig = file_get_contents(config_path('fe/candidatura.php'));

        $this->assertSame('model:TitoloStudio', config('foorms.candidato.view.fields.frat1_titolo_studio_id.options'));
        $this->assertSame('model:TitoloStudio', config('foorms.candidato.view.fields.frat2_titolo_studio_id.options'));
        $this->assertSame('model:TitoloStudio', config('foorms.candidato.view.fields.frat3_titolo_studio_id.options'));

        $this->assertSame('model:TitoloStudio', config('foorms.api_candidato.view.fields.frat1_titolo_studio_id.options'));
        $this->assertSame('model:TitoloStudio', config('foorms.api_candidato.view.fields.frat2_titolo_studio_id.options'));
        $this->assertSame('model:TitoloStudio', config('foorms.api_candidato.view.fields.frat3_titolo_studio_id.options'));

        $this->assertStringContainsString("'frat1_titolo_studio_id' => []", $candidaturaConfig);
        $this->assertStringContainsString("'frat2_titolo_studio_id' => []", $candidaturaConfig);
        $this->assertStringContainsString("'frat3_titolo_studio_id' => []", $candidaturaConfig);

        $labels = include resource_path('lang/it/fields.php');
        $this->assertSame('Titolo studio fratello/sorella maggiore 1', $labels['frat1_titolo_studio_id']);
        $this->assertSame('Titolo studio fratello/sorella maggiore 2', $labels['frat2_titolo_studio_id']);
        $this->assertSame('Titolo studio fratello/sorella maggiore 3', $labels['frat3_titolo_studio_id']);
    }

    public function test_views_and_admin_metadata_include_fratelli_fields_in_the_expected_order()
    {
        $formView = file_get_contents(resource_path('views/sns/candidature/sezioni/genitori.blade.php'));
        $summaryView = file_get_contents(resource_path('views/sns/candidature/sezioni_riepilogo/genitori.blade.php'));
        $modelConfig = file_get_contents(resource_path('roma-vue-4.0.0/src/data/modelsConfs/app/ModelCandidato.js'));
        $adminView = file_get_contents(resource_path('roma-vue-4.0.0/src/views/pages/app/Candidato.vue'));
        $exportFoormList = file_get_contents(app_path('Foorm/ApiCandidato/FoormList.php'));

        $this->assertStringContainsString("frat1_titolo_studio_id", $formView);
        $this->assertStringContainsString("frat2_titolo_studio_id", $formView);
        $this->assertStringContainsString("frat3_titolo_studio_id", $formView);
        $this->assertStringContainsString("\$candidatura->titoloFrat1?->nome", $summaryView);
        $this->assertStringContainsString("\$candidatura->titoloFrat2?->nome", $summaryView);
        $this->assertStringContainsString("\$candidatura->titoloFrat3?->nome", $summaryView);

        $this->assertLessThan(
            strpos($formView, "gen1_professione_id"),
            strpos($formView, "frat1_titolo_studio_id")
        );
        $this->assertGreaterThan(
            strpos($formView, "gen2_titolo_studio_id"),
            strpos($formView, "frat1_titolo_studio_id")
        );

        $this->assertStringContainsString("'frat1_titolo_studio_id'", $modelConfig);
        $this->assertStringContainsString("'frat2_titolo_studio_id'", $modelConfig);
        $this->assertStringContainsString("'frat3_titolo_studio_id'", $modelConfig);
        $this->assertStringContainsString("'frat1_titolo_studio_id'", $adminView);
        $this->assertStringContainsString("'frat2_titolo_studio_id'", $adminView);
        $this->assertStringContainsString("'frat3_titolo_studio_id'", $adminView);
        $this->assertStringContainsString("\"frat1_titolo_studio_id\"", $exportFoormList);
        $this->assertStringContainsString("\"frat2_titolo_studio_id\"", $exportFoormList);
        $this->assertStringContainsString("\"frat3_titolo_studio_id\"", $exportFoormList);
    }
}
