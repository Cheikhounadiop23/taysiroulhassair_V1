<?php

// Test unitaire minimal du squelette. Valide que PHPUnit peut charger et exécuter la suite unitaire.

namespace Tests\Unit;

use PHPUnit\Framework\TestCase;

class ExampleTest extends TestCase
{
    /**
     * A basic test example.
     */
    public function test_that_true_is_true(): void
    {
        $this->assertTrue(true);
    }
}
