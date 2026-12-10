<?php

// Composant du pipeline HTTP SubmissionRolledBack. Décide si et avec quelles garanties la requête poursuit son
// chemin vers le contrôleur.

namespace App\Http\Middleware;

use RuntimeException;
use Symfony\Component\HttpFoundation\Response;

/**
 * Thrown inside the idempotency transaction to undo a submission that will not
 * be reported as a success, and carries the response the client still has to
 * receive once the rollback is done.
 */
final class SubmissionRolledBack extends RuntimeException
{
    public function __construct(public readonly Response $response)
    {
        parent::__construct('La soumission a été annulée.');
    }
}
