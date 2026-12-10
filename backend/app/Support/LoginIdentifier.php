<?php

// Normalise le nom d’utilisateur ou l’adresse email utilisés au login. La clé dérivée sert également à
// appliquer un compteur de débit cohérent.

namespace App\Support;

use App\Models\User;

final class LoginIdentifier
{
    // Trie les clés associatives et représente les pièces par leurs caractéristiques et leur empreinte.
    // L’ordre des listes reste significatif.
    public static function normalize(string $identifier): string
    {
        return mb_strtolower(preg_replace('/\s+/', '', $identifier) ?? '');
    }

    public static function rateLimitKey(string $identifier): string
    {
        $normalized = self::normalize($identifier);

        $userId = User::query()
            ->whereRaw('LOWER(username) = ?', [$normalized])
            ->value('id');

        if ($userId === null) {
            $userId = User::query()
                ->whereRaw('LOWER(email) = ?', [$normalized])
                ->value('id');
        }

        return $userId === null
            ? 'identifier:'.hash('sha256', $normalized)
            : 'user:'.$userId;
    }
}
