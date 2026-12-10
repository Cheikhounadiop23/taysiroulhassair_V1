<?php

// Contrôle les contrats disponibles sous l’ancien préfixe et les différences prévues avec la version
// canonique.

namespace Tests\Feature;

use Tests\TestCase;

class ApiCompatibilityAliasTest extends TestCase
{
    public function test_legacy_routes_reuse_the_laravel_controllers_for_supported_operations(): void
    {
        $routes = app('router')->getRoutes();
        $routePairs = [
            'health' => ['api.v1.health', 'api.legacy.health'],
            'auth.login' => ['api.v1.auth.login', 'api.legacy.auth.login'],
            'auth.logout' => ['api.v1.auth.logout', 'api.legacy.auth.logout'],
            'auth.me' => ['api.v1.auth.me', 'api.legacy.auth.me'],
            'admin.dossiers.index' => ['api.v1.admin.dossiers.index', 'api.legacy.admin.dossiers.index'],
            'admin.dossiers.show' => ['api.v1.admin.dossiers.show', 'api.legacy.admin.dossiers.show'],
            'admin.dossiers.files.download' => ['api.v1.admin.dossiers.files.download', 'api.legacy.admin.dossiers.files.download'],
            'admin.dossiers.status.update' => ['api.v1.admin.dossiers.status.update', 'api.legacy.admin.dossiers.status.update'],
            'contacts.store' => ['api.v1.contacts.store', 'api.legacy.contacts.store'],
            'pre-registrations.store' => ['api.v1.pre-registrations.store', 'api.legacy.pre-registrations.store'],
            'club-joins.store' => ['api.v1.club-joins.store', 'api.legacy.club-joins.store'],
            'applications.store' => ['api.v1.applications.store', 'api.legacy.applications.store'],
        ];

        foreach ($routePairs as $operation => [$versionedName, $legacyName]) {
            $versioned = $routes->getByName($versionedName);
            $legacy = $routes->getByName($legacyName);

            $this->assertNotNull($versioned, "Route versionnée absente pour {$operation}.");
            $this->assertNotNull($legacy, "Alias historique absent pour {$operation}.");
            $this->assertSame($versioned->getActionName(), $legacy->getActionName());
        }

        // Deletion is the one admin operation kept off the legacy prefix, as
        // docs/api-administration.md states.
        $this->assertNotNull($routes->getByName('api.v1.admin.dossiers.destroy'));
        $this->assertNull($routes->getByName('api.legacy.admin.dossiers.destroy'));
    }

    public function test_legacy_health_alias_uses_laravel_database_health_check(): void
    {
        $this->getJson('/api/health')
            ->assertOk()
            ->assertJson([
                'status' => 'ok',
                'database' => 'up',
            ]);
    }
}
