<?php

// Assemble les routes, les middlewares et le rendu des exceptions avant que le framework traite une requête.
// C’est le point de jonction entre les conventions Laravel et le contrat JSON du projet.

use App\Http\Middleware\RejectOversizedPost;
use Illuminate\Auth\Access\AuthorizationException;
use Illuminate\Auth\AuthenticationException;
use Illuminate\Database\Eloquent\ModelNotFoundException;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;
use Symfony\Component\HttpKernel\Exception\HttpExceptionInterface;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        api: __DIR__.'/../routes/api.php',
        commands: __DIR__.'/../routes/console.php',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        $middleware->appendToGroup('api', RejectOversizedPost::class);
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        $exceptions->dontReportWhen(fn (Throwable $exception): bool => request()->is('api/*'));
        $exceptions->shouldRenderJsonWhen(
            fn (Request $request) => $request->is('api/*') || $request->expectsJson(),
        );

        $exceptions->render(function (Throwable $exception, Request $request) {
            if (! $request->is('api/*')) {
                return null;
            }

            if ($exception instanceof ValidationException) {
                return response()->json([
                    'success' => false,
                    'error' => 'Données invalides.',
                    'details' => ['errors' => $exception->errors()],
                ], 422);
            }

            $status = match (true) {
                $exception instanceof AuthenticationException => 401,
                $exception instanceof AuthorizationException => 403,
                $exception instanceof ModelNotFoundException => 404,
                $exception instanceof HttpExceptionInterface => $exception->getStatusCode(),
                default => 500,
            };

            $message = match ($status) {
                401 => 'Authentification requise.',
                403 => 'Accès refusé.',
                404 => 'Ressource introuvable.',
                400 => 'Corps de requête invalide.',
                405 => 'Méthode non autorisée.',
                413 => 'Requête trop volumineuse.',
                429 => 'Trop de requêtes. Réessayez plus tard.',
                default => 'Erreur interne du serveur.',
            };

            if ($status >= 500) {
                logger()->error('api.unhandled_exception', [
                    'exception_class' => $exception::class,
                    'method' => $request->method(),
                    'path' => $request->path(),
                ]);

                $status = 500;
            }

            return response()->json([
                'success' => false,
                'error' => $message,
                'details' => (object) [],
            ], $status);
        });
    })->create();
