<?php

namespace Database\Seeders;

use App\Models\Category;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class CategorySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $categories = [
            [
                'name' => 'Fashion Wanita',
                'description' => 'Koleksi fashion terbaru untuk wanita modern',
            ],
            [
                'name' => 'Fashion Pria',
                'description' => 'Gaya fashion terkini untuk pria stylish',
            ],
            [
                'name' => 'Aksesoris',
                'description' => 'Aksesoris pelengkap untuk menunjang penampilan',
            ],
            [
                'name' => 'Tas & Dompet',
                'description' => 'Tas dan dompet berkualitas untuk kebutuhan sehari-hari',
            ],
            [
                'name' => 'Sepatu',
                'description' => 'Sepatu berkualitas untuk berbagai aktivitas',
            ],
            [
                'name' => 'Kecantikan',
                'description' => 'Produk kecantikan untuk merawat diri',
            ],
        ];

        foreach ($categories as $category) {
            Category::create([
                'name' => $category['name'],
                'slug' => Str::slug($category['name']),
                'description' => $category['description'],
                'image' => null,
            ]);
        }
    }
}