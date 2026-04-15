<?php

namespace Tests;

use Illuminate\Contracts\Console\Kernel;
use RuntimeException;

trait CreatesApplication
{
    /**
     * Creates the application.
     *
     * @return \Illuminate\Foundation\Application
     */
    public function createApplication()
    {
        $app = require __DIR__.'/../bootstrap/app.php';

        $app->make(Kernel::class)->bootstrap();
        $this->prepareTestingDatabase($app);

        return $app;
    }

    protected function prepareTestingDatabase($app): void
    {
        if (!$app->environment('testing')) {
            return;
        }

        $connection = $app['config']->get('database.default');
        if ($connection !== 'mysql') {
            return;
        }

        $database = (string) $app['config']->get("database.connections.{$connection}.database");

        if (!$this->isSafeTestingDatabaseName($database)) {
            throw new RuntimeException("Refusing to run tests on unsafe database [{$database}].");
        }

    }

    protected function isSafeTestingDatabaseName(string $database): bool
    {
        $database = strtolower(trim($database));

        return $database !== '' && str_contains($database, 'test');
    }
}
