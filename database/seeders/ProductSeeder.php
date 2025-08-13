<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Product;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class ProductSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $categories = Category::all();

        $featuredProducts = [
            [
                'name' => 'Dress Elegan Wanita Premium',
                'category' => 'Fashion Wanita',
                'description' => 'Dress elegan dengan bahan berkualitas tinggi, cocok untuk acara formal maupun kasual. Tersedia dalam berbagai ukuran dan warna.',
                'price' => 299000,
                'original_price' => 399000,
                'stock' => 25,
                'variations' => ['size' => ['S', 'M', 'L', 'XL'], 'color' => ['Hitam', 'Navy', 'Maroon']],
                'is_featured' => true,
            ],
            [
                'name' => 'Kemeja Formal Pria Slim Fit',
                'category' => 'Fashion Pria',
                'description' => 'Kemeja formal dengan potongan slim fit yang modern. Bahan katun premium yang nyaman dan tidak mudah kusut.',
                'price' => 199000,
                'original_price' => 249000,
                'stock' => 30,
                'variations' => ['size' => ['M', 'L', 'XL', 'XXL'], 'color' => ['Putih', 'Biru Muda', 'Abu-abu']],
                'is_featured' => true,
            ],
            [
                'name' => 'Tas Kulit Asli Premium',
                'category' => 'Tas & Dompet',
                'description' => 'Tas kulit asli dengan kualitas premium. Desain elegan dan fungsional dengan banyak kantong penyimpanan.',
                'price' => 899000,
                'original_price' => 1299000,
                'stock' => 15,
                'variations' => ['color' => ['Cokelat', 'Hitam', 'Tan']],
                'is_featured' => true,
            ],
            [
                'name' => 'Sepatu Sneakers Casual',
                'category' => 'Sepatu',
                'description' => 'Sepatu sneakers dengan desain modern dan nyaman digunakan untuk aktivitas sehari-hari.',
                'price' => 449000,
                'original_price' => 599000,
                'stock' => 40,
                'variations' => ['size' => ['38', '39', '40', '41', '42', '43'], 'color' => ['Putih', 'Hitam', 'Abu-abu']],
                'is_featured' => true,
            ],
        ];

        foreach ($featuredProducts as $productData) {
            $category = $categories->where('name', $productData['category'])->first();
            if ($category) {
                Product::create([
                    'category_id' => $category->id,
                    'name' => $productData['name'],
                    'slug' => Str::slug($productData['name'] . '-' . random_int(1000, 9999)),
                    'description' => $productData['description'],
                    'price' => $productData['price'],
                    'original_price' => $productData['original_price'],
                    'stock' => $productData['stock'],
                    'sku' => 'SKU-' . strtoupper(Str::random(6)),
                    'status' => 'active',
                    'images' => [
                        'https://picsum.photos/400/400?random=' . random_int(1, 1000),
                        'https://picsum.photos/400/400?random=' . random_int(1001, 2000),
                        'https://picsum.photos/400/400?random=' . random_int(2001, 3000),
                    ],
                    'shipped_from' => 'Jakarta',
                    'weight' => random_int(100, 2000) / 1000,
                    'variations' => $productData['variations'],
                    'is_featured' => $productData['is_featured'],
                ]);
            }
        }

        // Create additional random products
        foreach ($categories as $category) {
            Product::factory()
                ->count(random_int(3, 8))
                ->active()
                ->create(['category_id' => $category->id]);
        }
    }
}