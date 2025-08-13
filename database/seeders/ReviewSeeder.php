<?php

namespace Database\Seeders;

use App\Models\Review;
use App\Models\Product;
use App\Models\Customer;
use Illuminate\Database\Seeder;

class ReviewSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $products = Product::active()->get();
        $customers = Customer::all();

        // Create featured reviews
        $featuredReviews = [
            [
                'rating' => 5,
                'comment' => 'Produk sangat berkualitas! Barang sampai dengan cepat dan sesuai ekspektasi. Packaging rapi dan aman. Recommended banget untuk yang mau beli.',
                'is_featured' => true,
            ],
            [
                'rating' => 5,
                'comment' => 'Pelayanan excellent, barang original 100%. Sudah beberapa kali order di Toko Souvia dan selalu puas. Terima kasih!',
                'is_featured' => true,
            ],
            [
                'rating' => 5,
                'comment' => 'Kualitas produk di atas harga, worth it banget! Seller responsif dan ramah. Pengiriman kilat, packing sangat rapi.',
                'is_featured' => true,
            ],
        ];

        foreach ($featuredReviews as $reviewData) {
            if ($products->count() > 0 && $customers->count() > 0) {
                Review::create([
                    'product_id' => $products->random()->id,
                    'customer_id' => $customers->random()->id,
                    'rating' => $reviewData['rating'],
                    'comment' => $reviewData['comment'],
                    'is_verified' => true,
                    'is_featured' => $reviewData['is_featured'],
                ]);
            }
        }

        // Create regular reviews
        if ($products->count() > 0 && $customers->count() > 0) {
            Review::factory()
                ->count(50)
                ->create([
                    'product_id' => fn() => $products->random()->id,
                    'customer_id' => fn() => $customers->random()->id,
                ]);
        }
    }
}