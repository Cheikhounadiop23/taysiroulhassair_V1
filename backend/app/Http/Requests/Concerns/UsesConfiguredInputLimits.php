<?php

// Contrat de validation Laravel pour UsesConfiguredInputLimits. La forme validée alimente la logique métier
// avant tout enregistrement.

namespace App\Http\Requests\Concerns;

use Closure;

trait UsesConfiguredInputLimits
{
    // Construit la règle Laravel de longueur maximale à partir du groupe et du champ dans la configuration
    // métier.
    protected function textMax(string $group, string $field): string
    {
        return 'max:'.(int) config("daara.input_limits.text.{$group}.{$field}");
    }

    // Construit un validateur pour les arbres transmis par certains champs. La profondeur, le nombre
    // d’éléments et la longueur des chaînes limitent la structure avant stockage.
    protected function boundedTree(string $configKey): Closure
    {
        $maximumItems = (int) config("daara.input_limits.arrays.{$configKey}.max_items");
        $maximumLength = (int) config("daara.input_limits.arrays.{$configKey}.max_item_length");
        $maximumDepth = (int) config("daara.input_limits.arrays.{$configKey}.max_depth", 1);

        return function (string $attribute, mixed $value, Closure $fail) use ($maximumItems, $maximumLength, $maximumDepth): void {
            $valid = function (mixed $node, int $depth) use (&$valid, $maximumItems, $maximumLength, $maximumDepth): bool {
                if (is_array($node)) {
                    if ($depth >= $maximumDepth || count($node) > $maximumItems) {
                        return false;
                    }

                    foreach ($node as $key => $child) {
                        if (is_string($key) && mb_strlen($key) > $maximumLength) {
                            return false;
                        }

                        if (! $valid($child, $depth + 1)) {
                            return false;
                        }
                    }

                    return true;
                }

                return $node === null
                    || is_bool($node)
                    || is_int($node)
                    || is_float($node)
                    || (is_string($node) && mb_strlen($node) <= $maximumLength);
            };

            if (! is_array($value) || count($value) > $maximumItems || ! $valid($value, 0)) {
                $fail('La structure contient trop d’éléments, un texte trop long ou un niveau imbriqué non autorisé.');
            }
        };
    }
}
