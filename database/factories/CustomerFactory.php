<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Customer>
 */
class CustomerFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'name' => fake()->name(),
            'email' => fake()->unique()->safeEmail(),
            'phone' => fake()->phoneNumber(),
            'address' => fake()->address(),
            'city' => fake()->city(),
            'province' => fake()->randomElement([
                'DKI Jakarta',
                'Jawa Barat',
                'Jawa Tengah',
                'Jawa Timur',
                'Sumatera Utara',
                'Sumatera Selatan',
                'Bali',
                'Kalimantan Selatan',
            ]),
            'postal_code' => fake()->postcode(),
            'birth_date' => fake()->date(),
            'gender' => fake()->randomElement(['male', 'female']),
        ];
    }
}