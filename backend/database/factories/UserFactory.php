<?php

namespace Database\Factories;

use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Facades\Hash;

/** @extends Factory<User> */
class UserFactory extends Factory
{
    public function definition(): array
    {
        $email = fake()->unique()->safeEmail();

        return [
            'name' => fake()->name(),
            'username' => fake()->unique()->userName(),
            'email' => $email,
            'hashed_password' => Hash::make('Synthetic-Test-Password-123!'),
            'is_active' => true,
            'is_admin' => false,
            'can_download_documents' => false,
            'can_update_submission_status' => false,
            'can_delete_submissions' => false,
        ];
    }
}
