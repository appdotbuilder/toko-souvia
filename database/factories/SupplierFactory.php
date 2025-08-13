<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Supplier>
 */
class SupplierFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $companies = [
            'PT Fashion Indonesia',
            'CV Textile Jaya',
            'UD Garment Sukses',
            'PT Beauty Cosmetics',
            'CV Electronics Store',
            'PT Handphone Center',
            'UD Accessories Shop',
            'CV Leather Goods',
        ];

        return [
            'name' => fake()->randomElement($companies),
            'email' => fake()->unique()->companyEmail(),
            'phone' => fake()->phoneNumber(),
            'address' => fake()->address(),
            'contact_person' => fake()->name(),
            'status' => fake()->randomElement(['active', 'inactive']),
            'notes' => fake()->sentence(10),
        ];
    }
}