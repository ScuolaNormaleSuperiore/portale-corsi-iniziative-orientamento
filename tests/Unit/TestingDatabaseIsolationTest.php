<?php

namespace Tests\Unit;

use Tests\TestCase;

class TestingDatabaseIsolationTest extends TestCase
{
    public function test_testing_environment_uses_an_isolated_mysql_database()
    {
        $database = config('database.connections.mysql.database');

        $this->assertSame('testing', app()->environment());
        $this->assertSame('mysql', config('database.default'));
        $this->assertTrue(str_contains($database, 'test'));
        $this->assertNotSame('db', $database);
    }
}
