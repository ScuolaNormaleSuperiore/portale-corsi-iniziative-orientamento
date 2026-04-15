<?php

namespace Tests\Unit;

use Tests\TestCase;

class TestingDatabaseIsolationTest extends TestCase
{
    public function test_testing_environment_uses_an_isolated_sqlite_database()
    {
        $this->assertSame('testing', app()->environment());
        $this->assertSame('sqlite', config('database.default'));
        $this->assertSame(':memory:', config('database.connections.sqlite.database'));
    }
}
