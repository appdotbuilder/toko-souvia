<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Expense>
 */
class ExpenseFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $categories = [
            'Operasional',
            'Marketing',
            'Transportasi',
            'Utilitas',
            'Peralatan',
            'Konsumsi',
            'Administrasi',
            'Lainnya',
        ];

        return [
            'description' => fake()->sentence(),
            'amount' => fake()->numberBetween(50000, 1000000),
            'category' => fake()->randomElement($categories),
            'expense_date' => fake()->dateTimeThisYear(),
            'notes' => fake()->boolean(30) ? fake()->sentence() : null,
            'receipt_image' => fake()->boolean(20) ? 'receipts/' . fake()->uuid() . '.jpg' : null,
        ];
    }
}