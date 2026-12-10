<?php

// Commande Artisan CreateAdmin. Le nom console définit le point d’entrée opérateur et le code de retour
// résume le résultat de son exécution.

namespace App\Console\Commands;

use App\Models\User;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Str;

class CreateAdmin extends Command
{
    protected $signature = 'app:create-admin';

    protected $description = 'Créer interactivement un compte administrateur';

    // Point d’entrée appelé par Laravel. Les premières vérifications établissent si le traitement peut
    // avancer dans le contexte courant.
    public function handle(): int
    {
        do {
            $email = Str::lower(trim((string) $this->ask('Adresse e-mail administrateur')));
            $validator = Validator::make(['email' => $email], [
                'email' => ['required', 'email', 'max:191', 'unique:users,email'],
            ]);
            if ($validator->fails()) {
                $this->error('Adresse invalide ou déjà utilisée.');
            }
        } while ($validator->fails());

        do {
            $name = trim((string) $this->ask('Nom complet administrateur'));
            $validator = Validator::make(['name' => $name], [
                'name' => ['required', 'string', 'max:191'],
            ]);
            if ($validator->fails()) {
                $this->error('Le nom est obligatoire et ne doit pas dépasser 191 caractères.');
            }
        } while ($validator->fails());

        do {
            $password = (string) $this->secret('Mot de passe administrateur (12 caractères minimum)');
            $confirmation = (string) $this->secret('Confirmer le mot de passe');
            if (mb_strlen($password) < 12 || ! hash_equals($password, $confirmation)) {
                $this->error('Le mot de passe doit contenir au moins 12 caractères et correspondre à sa confirmation.');
            }
        } while (mb_strlen($password) < 12 || ! hash_equals($password, $confirmation));

        $baseUsername = Str::slug(Str::before($email, '@')) ?: 'admin';
        $username = mb_substr($baseUsername, 0, 80);
        while (User::query()->where('username', $username)->exists()) {
            $suffix = '-'.Str::lower(Str::random(6));
            $username = mb_substr($baseUsername, 0, 80 - mb_strlen($suffix)).$suffix;
        }

        $canDownloadDocuments = $this->confirm('Accorder le téléchargement des pièces jointes ?', false);
        $canUpdateSubmissionStatus = $this->confirm('Accorder la modification du statut des candidatures ?', false);
        $canDeleteSubmissions = $this->confirm('Accorder la suppression définitive des dossiers ?', false);

        User::query()->create([
            'name' => $name,
            'username' => $username,
            'email' => $email,
            'hashed_password' => Hash::make($password),
            'is_active' => true,
            'is_admin' => true,
            'can_download_documents' => $canDownloadDocuments,
            'can_update_submission_status' => $canUpdateSubmissionStatus,
            'can_delete_submissions' => $canDeleteSubmissions,
        ]);

        $this->info('Compte administrateur créé.');

        return self::SUCCESS;
    }
}
