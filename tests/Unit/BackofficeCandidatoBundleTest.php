<?php

namespace Tests\Unit;

use Tests\TestCase;

class BackofficeCandidatoBundleTest extends TestCase
{
    public function test_published_backoffice_bundle_contains_fratelli_titolo_studio_fields()
    {
        $head = file_get_contents(resource_path('views/roma-vue/includes/head.blade.php'));

        $this->assertMatchesRegularExpression('/src="(?<src>\\/roma-vue\\/assets\\/index-[^"]+\\.js)"/', $head);

        preg_match('/src="(?<src>\\/roma-vue\\/assets\\/index-[^"]+\\.js)"/', $head, $matches);
        $indexAssetPath = public_path(ltrim($matches['src'], '/'));
        $indexBundle = file_get_contents($indexAssetPath);

        $this->assertMatchesRegularExpression('/Candidato-[A-Za-z0-9]+\\.js/', $indexBundle);

        preg_match('/(?<chunk>Candidato-[A-Za-z0-9]+\\.js)/', $indexBundle, $chunkMatches);
        $bundle = file_get_contents(public_path('roma-vue/assets/' . $chunkMatches['chunk']));

        $this->assertStringContainsString('frat1_titolo_studio_id', $bundle);
        $this->assertStringContainsString('frat2_titolo_studio_id', $bundle);
        $this->assertStringContainsString('frat3_titolo_studio_id', $bundle);
    }
}
