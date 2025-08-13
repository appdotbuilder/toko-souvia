<?php

namespace Database\Factories;

use App\Models\Supplier;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Purchase>
 */
class PurchaseFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'purchase_number' => 'PO-' . fake()->unique()->numerify('##########'),
            'supplier_id' => Supplier::factory(),
            'purchase_date' => fake()->dateTimeThisYear(),
            'status' => fake()->randomElement(['pending', 'received', 'cancelled']),
            'total_amount' => fake()->numberBetween(500000, 5000000),
            'notes' => fake()->boolean(30) ? fake()->sentence() : null,
        ];
    }
}