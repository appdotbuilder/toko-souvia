<?php

namespace Database\Factories;

use App\Models\Customer;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Order>
 */
class OrderFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $subtotal = fake()->numberBetween(100000, 2000000);
        $shippingCost = fake()->numberBetween(0, 50000);
        $tax = $subtotal * 0.1;
        $total = $subtotal + $shippingCost + $tax;

        return [
            'order_number' => 'ORD-' . fake()->unique()->numerify('##########'),
            'customer_id' => Customer::factory(),
            'status' => fake()->randomElement(['pending', 'processing', 'shipped', 'delivered', 'cancelled']),
            'subtotal' => $subtotal,
            'shipping_cost' => $shippingCost,
            'tax' => $tax,
            'total' => $total,
            'payment_method' => fake()->randomElement(['bank_transfer', 'qris', 'cod']),
            'payment_status' => fake()->randomElement(['pending', 'paid', 'failed']),
            'notes' => fake()->boolean(30) ? fake()->sentence() : null,
            'shipping_address' => [
                'name' => fake()->name(),
                'phone' => fake()->phoneNumber(),
                'address' => fake()->address(),
                'city' => fake()->city(),
                'province' => fake()->randomElement([
                    'DKI Jakarta',
                    'Jawa Barat',
                    'Jawa Tengah', 
                    'Jawa Timur',
                    'Sumatera Utara',
                ]),
                'postal_code' => fake()->postcode(),
            ],
            'shipped_at' => fake()->boolean(40) ? fake()->dateTimeThisMonth() : null,
            'delivered_at' => fake()->boolean(20) ? fake()->dateTimeThisMonth() : null,
        ];
    }
}