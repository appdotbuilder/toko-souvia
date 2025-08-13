<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Category>
 */
class CategoryFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $categories = [
            'Fashion Wanita',
            'Fashion Pria',
            'Aksesoris',
            'Tas & Dompet',
            'Sepatu',
            'Kecantikan',
            'Elektronik',
            'Handphone & Tablet',
        ];

        $name = fake()->randomElement($categories);
        
        return [
            'name' => $name,
            'slug' => Str::slug($name),
            'description' => fake()->sentence(10),
            'image' => null,
        ];
    }
}