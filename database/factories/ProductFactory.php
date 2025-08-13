<?php

namespace Database\Factories;

use App\Models\Category;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Product>
 */
class ProductFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $products = [
            'Dress Casual Wanita',
            'Kemeja Formal Pria',
            'Celana Jeans Slim Fit',
            'Kalung Emas 18K',
            'Tas Selempang Kulit',
            'Sepatu Sneakers Putih',
            'Foundation Liquid',
            'Smartphone Android',
            'Tablet 10 Inch',
            'Earphone Bluetooth',
            'Jaket Hoodie Premium',
            'Rok Mini Denim',
            'Cincin Perak Sterling',
            'Dompet Kulit Asli',
            'Sandal Flat Wanita',
        ];

        $name = fake()->randomElement($products);
        $price = fake()->numberBetween(50000, 2000000);
        $originalPrice = fake()->boolean(30) ? $price + fake()->numberBetween(10000, 500000) : null;

        return [
            'category_id' => Category::factory(),
            'name' => $name,
            'slug' => Str::slug($name . '-' . fake()->unique()->numberBetween(1000, 9999)),
            'description' => fake()->paragraphs(3, true),
            'price' => $price,
            'original_price' => $originalPrice,
            'stock' => fake()->numberBetween(0, 100),
            'sku' => 'SKU-' . fake()->unique()->numerify('######'),
            'status' => fake()->randomElement(['active', 'inactive']),
            'images' => [
                'https://picsum.photos/400/400?random=' . fake()->numberBetween(1, 1000),
                'https://picsum.photos/400/400?random=' . fake()->numberBetween(1001, 2000),
                'https://picsum.photos/400/400?random=' . fake()->numberBetween(2001, 3000),
            ],
            'shipped_from' => fake()->randomElement(['Jakarta', 'Surabaya', 'Bandung', 'Medan', 'Semarang']),
            'weight' => fake()->randomFloat(2, 0.1, 5),
            'variations' => fake()->boolean(70) ? [
                'size' => ['S', 'M', 'L', 'XL'],
                'color' => ['Merah', 'Biru', 'Hitam', 'Putih'],
            ] : null,
            'is_featured' => fake()->boolean(20),
        ];
    }

    /**
     * Indicate that the product is featured.
     */
    public function featured(): static
    {
        return $this->state(fn (array $attributes) => [
            'is_featured' => true,
        ]);
    }

    /**
     * Indicate that the product is active.
     */
    public function active(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => 'active',
        ]);
    }
}